(function () {
    const add = goGroup("Go Web Services and Backend Projects");

    add(871, "Go Backend Development", "در این درس «Go Backend Development» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["Go Backend Development: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «Go Backend Development» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// Go Backend Development\npackage main\n\nimport (\n    \"encoding/json\"\n    \"fmt\"\n)\n\nfunc main() {\n    data, _ := json.Marshal(map[string]string{\"status\": \"ok\"})\n    fmt.Println(string(data))\n}",
        "{\"status\":\"ok\"}",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(872, "Web Application Architecture", "در این درس «Web Application Architecture» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["Web Application Architecture: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «Web Application Architecture» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// Web Application Architecture\npackage main\n\nimport (\n    \"encoding/json\"\n    \"fmt\"\n)\n\nfunc main() {\n    data, _ := json.Marshal(map[string]string{\"status\": \"ok\"})\n    fmt.Println(string(data))\n}",
        "{\"status\":\"ok\"}",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(873, "REST API Development", "در این درس «REST API Development» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["REST API Development: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «REST API Development» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// REST API Development\npackage main\n\nimport (\n    \"encoding/json\"\n    \"fmt\"\n)\n\nfunc main() {\n    data, _ := json.Marshal(map[string]string{\"status\": \"ok\"})\n    fmt.Println(string(data))\n}",
        "{\"status\":\"ok\"}",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(874, "REST API Design", "در این درس «REST API Design» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["REST API Design: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «REST API Design» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// REST API Design\npackage main\n\nimport (\n    \"encoding/json\"\n    \"fmt\"\n)\n\nfunc main() {\n    data, _ := json.Marshal(map[string]string{\"status\": \"ok\"})\n    fmt.Println(string(data))\n}",
        "{\"status\":\"ok\"}",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(875, "HTTP Routing", "در این درس «HTTP Routing» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["HTTP Routing: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «HTTP Routing» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// HTTP Routing\npackage main\n\nimport (\n    \"encoding/json\"\n    \"fmt\"\n)\n\nfunc main() {\n    data, _ := json.Marshal(map[string]string{\"status\": \"ok\"})\n    fmt.Println(string(data))\n}",
        "{\"status\":\"ok\"}",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(876, "Middleware Design", "در این درس «Middleware Design» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["Middleware Design: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «Middleware Design» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// Middleware Design\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc auth(next http.Handler) http.Handler {\n    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n        if r.Header.Get(\"Authorization\") == \"\" {\n            http.Error(w, \"unauthorized\", http.StatusUnauthorized)\n            return\n        }\n        next.ServeHTTP(w, r)\n    })\n}\n\nfunc main() {\n    _ = auth(http.NotFoundHandler())\n    fmt.Println(\"middleware wraps handlers\")\n}",
        "middleware wraps handlers",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(877, "Request Validation", "در این درس «Request Validation» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["Request Validation: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «Request Validation» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// Request Validation\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc auth(next http.Handler) http.Handler {\n    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n        if r.Header.Get(\"Authorization\") == \"\" {\n            http.Error(w, \"unauthorized\", http.StatusUnauthorized)\n            return\n        }\n        next.ServeHTTP(w, r)\n    })\n}\n\nfunc main() {\n    _ = auth(http.NotFoundHandler())\n    fmt.Println(\"middleware wraps handlers\")\n}",
        "middleware wraps handlers",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(878, "Authentication", "در این درس «Authentication» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["Authentication: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «Authentication» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// Authentication\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc auth(next http.Handler) http.Handler {\n    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n        if r.Header.Get(\"Authorization\") == \"\" {\n            http.Error(w, \"unauthorized\", http.StatusUnauthorized)\n            return\n        }\n        next.ServeHTTP(w, r)\n    })\n}\n\nfunc main() {\n    _ = auth(http.NotFoundHandler())\n    fmt.Println(\"middleware wraps handlers\")\n}",
        "middleware wraps handlers",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(879, "Authorization", "در این درس «Authorization» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["Authorization: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «Authorization» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// Authorization\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc auth(next http.Handler) http.Handler {\n    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n        if r.Header.Get(\"Authorization\") == \"\" {\n            http.Error(w, \"unauthorized\", http.StatusUnauthorized)\n            return\n        }\n        next.ServeHTTP(w, r)\n    })\n}\n\nfunc main() {\n    _ = auth(http.NotFoundHandler())\n    fmt.Println(\"middleware wraps handlers\")\n}",
        "middleware wraps handlers",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(880, "Session Management", "در این درس «Session Management» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["Session Management: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «Session Management» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// Session Management\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc auth(next http.Handler) http.Handler {\n    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n        if r.Header.Get(\"Authorization\") == \"\" {\n            http.Error(w, \"unauthorized\", http.StatusUnauthorized)\n            return\n        }\n        next.ServeHTTP(w, r)\n    })\n}\n\nfunc main() {\n    _ = auth(http.NotFoundHandler())\n    fmt.Println(\"middleware wraps handlers\")\n}",
        "middleware wraps handlers",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(881, "JWT Concepts", "در این درس «JWT Concepts» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["JWT Concepts: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «JWT Concepts» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// JWT Concepts\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"header.payload.signature\")\n}",
        "header.payload.signature",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(882, "Database Integration", "در این درس «Database Integration» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["Database Integration: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «Database Integration» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// Database Integration\npackage main\n\nimport (\n    \"context\"\n    \"fmt\"\n    \"os\"\n    \"time\"\n)\n\nfunc main() {\n    ctx, cancel := context.WithTimeout(context.Background(), time.Second)\n    defer cancel()\n    os.Setenv(\"APP_ENV\", \"dev\")\n    fmt.Println(ctx.Err() == nil, os.Getenv(\"APP_ENV\"))\n}",
        "true dev",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(883, "SQL Database Application", "در این درس «SQL Database Application» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["SQL Database Application: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «SQL Database Application» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// SQL Database Application\npackage main\n\nimport (\n    \"context\"\n    \"fmt\"\n    \"os\"\n    \"time\"\n)\n\nfunc main() {\n    ctx, cancel := context.WithTimeout(context.Background(), time.Second)\n    defer cancel()\n    os.Setenv(\"APP_ENV\", \"dev\")\n    fmt.Println(ctx.Err() == nil, os.Getenv(\"APP_ENV\"))\n}",
        "true dev",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(884, "JSON API Development", "در این درس «JSON API Development» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["JSON API Development: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «JSON API Development» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// JSON API Development\npackage main\n\nimport (\n    \"encoding/json\"\n    \"fmt\"\n)\n\nfunc main() {\n    data, _ := json.Marshal(map[string]string{\"status\": \"ok\"})\n    fmt.Println(string(data))\n}",
        "{\"status\":\"ok\"}",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(885, "Configuration Management", "در این درس «Configuration Management» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["Configuration Management: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «Configuration Management» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// Configuration Management\npackage main\n\nimport (\n    \"context\"\n    \"fmt\"\n    \"os\"\n    \"time\"\n)\n\nfunc main() {\n    ctx, cancel := context.WithTimeout(context.Background(), time.Second)\n    defer cancel()\n    os.Setenv(\"APP_ENV\", \"dev\")\n    fmt.Println(ctx.Err() == nil, os.Getenv(\"APP_ENV\"))\n}",
        "true dev",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(886, "Environment Variables", "در این درس «Environment Variables» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["Environment Variables: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «Environment Variables» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// Environment Variables\npackage main\n\nimport (\n    \"context\"\n    \"fmt\"\n    \"os\"\n    \"time\"\n)\n\nfunc main() {\n    ctx, cancel := context.WithTimeout(context.Background(), time.Second)\n    defer cancel()\n    os.Setenv(\"APP_ENV\", \"dev\")\n    fmt.Println(ctx.Err() == nil, os.Getenv(\"APP_ENV\"))\n}",
        "true dev",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(887, "Logging and Monitoring", "در این درس «Logging and Monitoring» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["Logging and Monitoring: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «Logging and Monitoring» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// Logging and Monitoring\npackage main\n\nimport (\n    \"context\"\n    \"fmt\"\n    \"os\"\n    \"time\"\n)\n\nfunc main() {\n    ctx, cancel := context.WithTimeout(context.Background(), time.Second)\n    defer cancel()\n    os.Setenv(\"APP_ENV\", \"dev\")\n    fmt.Println(ctx.Err() == nil, os.Getenv(\"APP_ENV\"))\n}",
        "true dev",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(888, "Graceful Shutdown", "در این درس «Graceful Shutdown» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["Graceful Shutdown: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «Graceful Shutdown» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// Graceful Shutdown\npackage main\n\nimport (\n    \"context\"\n    \"fmt\"\n    \"os\"\n    \"time\"\n)\n\nfunc main() {\n    ctx, cancel := context.WithTimeout(context.Background(), time.Second)\n    defer cancel()\n    os.Setenv(\"APP_ENV\", \"dev\")\n    fmt.Println(ctx.Err() == nil, os.Getenv(\"APP_ENV\"))\n}",
        "true dev",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(889, "Context-Based Cancellation", "در این درس «Context-Based Cancellation» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["Context-Based Cancellation: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «Context-Based Cancellation» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// Context-Based Cancellation\npackage main\n\nimport (\n    \"context\"\n    \"fmt\"\n    \"os\"\n    \"time\"\n)\n\nfunc main() {\n    ctx, cancel := context.WithTimeout(context.Background(), time.Second)\n    defer cancel()\n    os.Setenv(\"APP_ENV\", \"dev\")\n    fmt.Println(ctx.Err() == nil, os.Getenv(\"APP_ENV\"))\n}",
        "true dev",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(890, "Background Workers", "در این درس «Background Workers» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["Background Workers: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «Background Workers» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// Background Workers\npackage main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    limiter := time.NewTicker(10 * time.Millisecond)\n    defer limiter.Stop()\n    <-limiter.C\n    fmt.Println(\"request allowed\")\n}",
        "request allowed",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(891, "Task Queues", "در این درس «Task Queues» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["Task Queues: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «Task Queues» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// Task Queues\npackage main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    limiter := time.NewTicker(10 * time.Millisecond)\n    defer limiter.Stop()\n    <-limiter.C\n    fmt.Println(\"request allowed\")\n}",
        "request allowed",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(892, "Caching", "در این درس «Caching» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["Caching: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «Caching» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// Caching\npackage main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    limiter := time.NewTicker(10 * time.Millisecond)\n    defer limiter.Stop()\n    <-limiter.C\n    fmt.Println(\"request allowed\")\n}",
        "request allowed",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(893, "Rate Limiting", "در این درس «Rate Limiting» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["Rate Limiting: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «Rate Limiting» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// Rate Limiting\npackage main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    limiter := time.NewTicker(10 * time.Millisecond)\n    defer limiter.Stop()\n    <-limiter.C\n    fmt.Println(\"request allowed\")\n}",
        "request allowed",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(894, "Microservices", "در این درس «Microservices» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["Microservices: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «Microservices» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// Microservices\npackage main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    limiter := time.NewTicker(10 * time.Millisecond)\n    defer limiter.Stop()\n    <-limiter.C\n    fmt.Println(\"request allowed\")\n}",
        "request allowed",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(895, "Service-to-Service Communication", "در این درس «Service-to-Service Communication» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["Service-to-Service Communication: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «Service-to-Service Communication» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// Service-to-Service Communication\npackage main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    limiter := time.NewTicker(10 * time.Millisecond)\n    defer limiter.Stop()\n    <-limiter.C\n    fmt.Println(\"request allowed\")\n}",
        "request allowed",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(896, "gRPC", "در این درس «gRPC» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["gRPC: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «gRPC» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// gRPC\npackage main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    limiter := time.NewTicker(10 * time.Millisecond)\n    defer limiter.Stop()\n    <-limiter.C\n    fmt.Println(\"request allowed\")\n}",
        "request allowed",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(897, "Protocol Buffers", "در این درس «Protocol Buffers» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["Protocol Buffers: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «Protocol Buffers» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// Protocol Buffers\npackage main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    limiter := time.NewTicker(10 * time.Millisecond)\n    defer limiter.Stop()\n    <-limiter.C\n    fmt.Println(\"request allowed\")\n}",
        "request allowed",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(898, "API Documentation", "در این درس «API Documentation» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["API Documentation: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «API Documentation» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// API Documentation\npackage main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    limiter := time.NewTicker(10 * time.Millisecond)\n    defer limiter.Stop()\n    <-limiter.C\n    fmt.Println(\"request allowed\")\n}",
        "request allowed",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(899, "Backend Deployment", "در این درس «Backend Deployment» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["Backend Deployment: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «Backend Deployment» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// Backend Deployment\n// Dockerfile نمونه:\n// FROM golang:1.22 AS build\n// WORKDIR /src\n// COPY . .\n// RUN go build -o /app ./cmd/server\n// FROM gcr.io/distroless/static\n// COPY --from=build /app /app\n// ENTRYPOINT [\"/app\"]\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"build once, run anywhere\")\n}",
        "build once, run anywhere",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(900, "Docker and Go", "در این درس «Docker and Go» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["Docker and Go: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «Docker and Go» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// Docker and Go\n// Dockerfile نمونه:\n// FROM golang:1.22 AS build\n// WORKDIR /src\n// COPY . .\n// RUN go build -o /app ./cmd/server\n// FROM gcr.io/distroless/static\n// COPY --from=build /app /app\n// ENTRYPOINT [\"/app\"]\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"build once, run anywhere\")\n}",
        "build once, run anywhere",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(901, "Go Application Containers", "در این درس «Go Application Containers» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["Go Application Containers: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «Go Application Containers» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// Go Application Containers\n// Dockerfile نمونه:\n// FROM golang:1.22 AS build\n// WORKDIR /src\n// COPY . .\n// RUN go build -o /app ./cmd/server\n// FROM gcr.io/distroless/static\n// COPY --from=build /app /app\n// ENTRYPOINT [\"/app\"]\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"build once, run anywhere\")\n}",
        "build once, run anywhere",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

    add(902, "Production Builds", "در این درس «Production Builds» را در Go بررسی می‌کنیم. این بخش معماری backend، REST، routing، middleware، اعتبارسنجی، احراز هویت، JWT، دیتابیس، logging و استقرار را پوشش می‌دهد.",
        ["Production Builds: سرویس را به لایه‌های handler/service/repository تقسیم کنید و context را در مرزهای I/O منتقل کنید.","مثال «Production Builds» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای production، graceful shutdown، timeout، logging ساختاریافته، پیکربندی محیطی و containerization را جدی بگیرید."],
        "// Production Builds\n// Dockerfile نمونه:\n// FROM golang:1.22 AS build\n// WORKDIR /src\n// COPY . .\n// RUN go build -o /app ./cmd/server\n// FROM gcr.io/distroless/static\n// COPY --from=build /app /app\n// ENTRYPOINT [\"/app\"]\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"build once, run anywhere\")\n}",
        "build once, run anywhere",
        "اعتبارسنجی ورودی و مدیریت خطا را در لبهٔ API انجام دهید و پیام‌های خطای داخلی را به کاربر افشا نکنید.");

})();
