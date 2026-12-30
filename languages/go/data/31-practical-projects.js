(function () {
    const add = goGroup("Go Practical Projects");

    add(903, "Hello World Application", "در این درس «Hello World Application» را در Go بررسی می‌کنیم. این بخش پروژه‌های عملی از ماشین‌حساب و CLI تا سرور HTTP، REST API، WebSocket، worker pool و microservice را پوشش می‌دهد.",
        ["Hello World Application: هر پروژه را با کوچک‌ترین نسخهٔ کارآمد شروع کنید و سپس تست و قابلیت‌ها را اضافه کنید.","مثال «Hello World Application» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای پروژه‌های شبکه‌ای و همگام از context، timeout و مدیریت خطا استفاده کنید."],
        "// Hello World Application\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"Hello, World!\")\n}",
        "Hello, World!",
        "پروژه را در packageهای کوچک تقسیم کنید و برای هر بخش تست بنویسید.");

    add(904, "Calculator", "در این درس «Calculator» را در Go بررسی می‌کنیم. این بخش پروژه‌های عملی از ماشین‌حساب و CLI تا سرور HTTP، REST API، WebSocket، worker pool و microservice را پوشش می‌دهد.",
        ["Calculator: هر پروژه را با کوچک‌ترین نسخهٔ کارآمد شروع کنید و سپس تست و قابلیت‌ها را اضافه کنید.","مثال «Calculator» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای پروژه‌های شبکه‌ای و همگام از context، timeout و مدیریت خطا استفاده کنید."],
        "// Calculator\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var a, b float64 = 12, 4\n    fmt.Println(a+b, a-b, a*b, a/b)\n}",
        "16 8 48 3",
        "پروژه را در packageهای کوچک تقسیم کنید و برای هر بخش تست بنویسید.");

    add(905, "Number Guessing Game", "در این درس «Number Guessing Game» را در Go بررسی می‌کنیم. این بخش پروژه‌های عملی از ماشین‌حساب و CLI تا سرور HTTP، REST API، WebSocket، worker pool و microservice را پوشش می‌دهد.",
        ["Number Guessing Game: هر پروژه را با کوچک‌ترین نسخهٔ کارآمد شروع کنید و سپس تست و قابلیت‌ها را اضافه کنید.","مثال «Number Guessing Game» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای پروژه‌های شبکه‌ای و همگام از context، timeout و مدیریت خطا استفاده کنید."],
        "// Number Guessing Game\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    target := 7\n    guess := 7\n    if guess == target {\n        fmt.Println(\"correct\")\n    }\n}",
        "correct",
        "پروژه را در packageهای کوچک تقسیم کنید و برای هر بخش تست بنویسید.");

    add(906, "CLI Application", "در این درس «CLI Application» را در Go بررسی می‌کنیم. این بخش پروژه‌های عملی از ماشین‌حساب و CLI تا سرور HTTP، REST API، WebSocket، worker pool و microservice را پوشش می‌دهد.",
        ["CLI Application: هر پروژه را با کوچک‌ترین نسخهٔ کارآمد شروع کنید و سپس تست و قابلیت‌ها را اضافه کنید.","مثال «CLI Application» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای پروژه‌های شبکه‌ای و همگام از context، timeout و مدیریت خطا استفاده کنید."],
        "// CLI Application\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    line := \"level=info msg=started\"\n    fmt.Println(strings.Contains(line, \"msg=started\"))\n}",
        "true",
        "پروژه را در packageهای کوچک تقسیم کنید و برای هر بخش تست بنویسید.");

    add(907, "File Management Tool", "در این درس «File Management Tool» را در Go بررسی می‌کنیم. این بخش پروژه‌های عملی از ماشین‌حساب و CLI تا سرور HTTP، REST API، WebSocket، worker pool و microservice را پوشش می‌دهد.",
        ["File Management Tool: هر پروژه را با کوچک‌ترین نسخهٔ کارآمد شروع کنید و سپس تست و قابلیت‌ها را اضافه کنید.","مثال «File Management Tool» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای پروژه‌های شبکه‌ای و همگام از context، timeout و مدیریت خطا استفاده کنید."],
        "// File Management Tool\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    line := \"level=info msg=started\"\n    fmt.Println(strings.Contains(line, \"msg=started\"))\n}",
        "true",
        "پروژه را در packageهای کوچک تقسیم کنید و برای هر بخش تست بنویسید.");

    add(908, "Log Analyzer", "در این درس «Log Analyzer» را در Go بررسی می‌کنیم. این بخش پروژه‌های عملی از ماشین‌حساب و CLI تا سرور HTTP، REST API، WebSocket، worker pool و microservice را پوشش می‌دهد.",
        ["Log Analyzer: هر پروژه را با کوچک‌ترین نسخهٔ کارآمد شروع کنید و سپس تست و قابلیت‌ها را اضافه کنید.","مثال «Log Analyzer» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای پروژه‌های شبکه‌ای و همگام از context، timeout و مدیریت خطا استفاده کنید."],
        "// Log Analyzer\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    line := \"level=info msg=started\"\n    fmt.Println(strings.Contains(line, \"msg=started\"))\n}",
        "true",
        "پروژه را در packageهای کوچک تقسیم کنید و برای هر بخش تست بنویسید.");

    add(909, "JSON Parser", "در این درس «JSON Parser» را در Go بررسی می‌کنیم. این بخش پروژه‌های عملی از ماشین‌حساب و CLI تا سرور HTTP، REST API، WebSocket، worker pool و microservice را پوشش می‌دهد.",
        ["JSON Parser: هر پروژه را با کوچک‌ترین نسخهٔ کارآمد شروع کنید و سپس تست و قابلیت‌ها را اضافه کنید.","مثال «JSON Parser» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای پروژه‌های شبکه‌ای و همگام از context، timeout و مدیریت خطا استفاده کنید."],
        "// JSON Parser\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    line := \"level=info msg=started\"\n    fmt.Println(strings.Contains(line, \"msg=started\"))\n}",
        "true",
        "پروژه را در packageهای کوچک تقسیم کنید و برای هر بخش تست بنویسید.");

    add(910, "CSV Processing Tool", "در این درس «CSV Processing Tool» را در Go بررسی می‌کنیم. این بخش پروژه‌های عملی از ماشین‌حساب و CLI تا سرور HTTP، REST API، WebSocket، worker pool و microservice را پوشش می‌دهد.",
        ["CSV Processing Tool: هر پروژه را با کوچک‌ترین نسخهٔ کارآمد شروع کنید و سپس تست و قابلیت‌ها را اضافه کنید.","مثال «CSV Processing Tool» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای پروژه‌های شبکه‌ای و همگام از context، timeout و مدیریت خطا استفاده کنید."],
        "// CSV Processing Tool\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    line := \"level=info msg=started\"\n    fmt.Println(strings.Contains(line, \"msg=started\"))\n}",
        "true",
        "پروژه را در packageهای کوچک تقسیم کنید و برای هر بخش تست بنویسید.");

    add(911, "Concurrent Web Crawler", "در این درس «Concurrent Web Crawler» را در Go بررسی می‌کنیم. این بخش پروژه‌های عملی از ماشین‌حساب و CLI تا سرور HTTP، REST API، WebSocket، worker pool و microservice را پوشش می‌دهد.",
        ["Concurrent Web Crawler: هر پروژه را با کوچک‌ترین نسخهٔ کارآمد شروع کنید و سپس تست و قابلیت‌ها را اضافه کنید.","مثال «Concurrent Web Crawler» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای پروژه‌های شبکه‌ای و همگام از context، timeout و مدیریت خطا استفاده کنید."],
        "// Concurrent Web Crawler\npackage main\n\nimport (\n    \"fmt\"\n    \"net/url\"\n)\n\nfunc main() {\n    u, _ := url.Parse(\"https://example.com/a\")\n    fmt.Println(u.Path)\n}",
        "/a",
        "پروژه را در packageهای کوچک تقسیم کنید و برای هر بخش تست بنویسید.");

    add(912, "HTTP Client", "در این درس «HTTP Client» را در Go بررسی می‌کنیم. این بخش پروژه‌های عملی از ماشین‌حساب و CLI تا سرور HTTP، REST API، WebSocket، worker pool و microservice را پوشش می‌دهد.",
        ["HTTP Client: هر پروژه را با کوچک‌ترین نسخهٔ کارآمد شروع کنید و سپس تست و قابلیت‌ها را اضافه کنید.","مثال «HTTP Client» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای پروژه‌های شبکه‌ای و همگام از context، timeout و مدیریت خطا استفاده کنید."],
        "// HTTP Client\npackage main\n\nimport (\n    \"fmt\"\n    \"net/url\"\n)\n\nfunc main() {\n    u, _ := url.Parse(\"https://example.com/a\")\n    fmt.Println(u.Path)\n}",
        "/a",
        "پروژه را در packageهای کوچک تقسیم کنید و برای هر بخش تست بنویسید.");

    add(913, "HTTP Server", "در این درس «HTTP Server» را در Go بررسی می‌کنیم. این بخش پروژه‌های عملی از ماشین‌حساب و CLI تا سرور HTTP، REST API، WebSocket، worker pool و microservice را پوشش می‌دهد.",
        ["HTTP Server: هر پروژه را با کوچک‌ترین نسخهٔ کارآمد شروع کنید و سپس تست و قابلیت‌ها را اضافه کنید.","مثال «HTTP Server» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای پروژه‌های شبکه‌ای و همگام از context، timeout و مدیریت خطا استفاده کنید."],
        "// HTTP Server\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    mux := http.NewServeMux()\n    mux.HandleFunc(\"GET /tasks\", func(w http.ResponseWriter, r *http.Request) {\n        w.Write([]byte(\"[]\"))\n    })\n    fmt.Println(\"REST API ready\")\n}",
        "REST API ready",
        "پروژه را در packageهای کوچک تقسیم کنید و برای هر بخش تست بنویسید.");

    add(914, "REST API", "در این درس «REST API» را در Go بررسی می‌کنیم. این بخش پروژه‌های عملی از ماشین‌حساب و CLI تا سرور HTTP، REST API، WebSocket، worker pool و microservice را پوشش می‌دهد.",
        ["REST API: هر پروژه را با کوچک‌ترین نسخهٔ کارآمد شروع کنید و سپس تست و قابلیت‌ها را اضافه کنید.","مثال «REST API» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای پروژه‌های شبکه‌ای و همگام از context، timeout و مدیریت خطا استفاده کنید."],
        "// REST API\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    mux := http.NewServeMux()\n    mux.HandleFunc(\"GET /tasks\", func(w http.ResponseWriter, r *http.Request) {\n        w.Write([]byte(\"[]\"))\n    })\n    fmt.Println(\"REST API ready\")\n}",
        "REST API ready",
        "پروژه را در packageهای کوچک تقسیم کنید و برای هر بخش تست بنویسید.");

    add(915, "CRUD Application", "در این درس «CRUD Application» را در Go بررسی می‌کنیم. این بخش پروژه‌های عملی از ماشین‌حساب و CLI تا سرور HTTP، REST API، WebSocket، worker pool و microservice را پوشش می‌دهد.",
        ["CRUD Application: هر پروژه را با کوچک‌ترین نسخهٔ کارآمد شروع کنید و سپس تست و قابلیت‌ها را اضافه کنید.","مثال «CRUD Application» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای پروژه‌های شبکه‌ای و همگام از context، timeout و مدیریت خطا استفاده کنید."],
        "// CRUD Application\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    mux := http.NewServeMux()\n    mux.HandleFunc(\"GET /tasks\", func(w http.ResponseWriter, r *http.Request) {\n        w.Write([]byte(\"[]\"))\n    })\n    fmt.Println(\"REST API ready\")\n}",
        "REST API ready",
        "پروژه را در packageهای کوچک تقسیم کنید و برای هر بخش تست بنویسید.");

    add(916, "Database Management Application", "در این درس «Database Management Application» را در Go بررسی می‌کنیم. این بخش پروژه‌های عملی از ماشین‌حساب و CLI تا سرور HTTP، REST API، WebSocket، worker pool و microservice را پوشش می‌دهد.",
        ["Database Management Application: هر پروژه را با کوچک‌ترین نسخهٔ کارآمد شروع کنید و سپس تست و قابلیت‌ها را اضافه کنید.","مثال «Database Management Application» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای پروژه‌های شبکه‌ای و همگام از context، timeout و مدیریت خطا استفاده کنید."],
        "// Database Management Application\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    mux := http.NewServeMux()\n    mux.HandleFunc(\"GET /tasks\", func(w http.ResponseWriter, r *http.Request) {\n        w.Write([]byte(\"[]\"))\n    })\n    fmt.Println(\"REST API ready\")\n}",
        "REST API ready",
        "پروژه را در packageهای کوچک تقسیم کنید و برای هر بخش تست بنویسید.");

    add(917, "Authentication API", "در این درس «Authentication API» را در Go بررسی می‌کنیم. این بخش پروژه‌های عملی از ماشین‌حساب و CLI تا سرور HTTP، REST API، WebSocket، worker pool و microservice را پوشش می‌دهد.",
        ["Authentication API: هر پروژه را با کوچک‌ترین نسخهٔ کارآمد شروع کنید و سپس تست و قابلیت‌ها را اضافه کنید.","مثال «Authentication API» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای پروژه‌های شبکه‌ای و همگام از context، timeout و مدیریت خطا استفاده کنید."],
        "// Authentication API\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    mux := http.NewServeMux()\n    mux.HandleFunc(\"GET /tasks\", func(w http.ResponseWriter, r *http.Request) {\n        w.Write([]byte(\"[]\"))\n    })\n    fmt.Println(\"REST API ready\")\n}",
        "REST API ready",
        "پروژه را در packageهای کوچک تقسیم کنید و برای هر بخش تست بنویسید.");

    add(918, "WebSocket Chat Server", "در این درس «WebSocket Chat Server» را در Go بررسی می‌کنیم. این بخش پروژه‌های عملی از ماشین‌حساب و CLI تا سرور HTTP، REST API، WebSocket، worker pool و microservice را پوشش می‌دهد.",
        ["WebSocket Chat Server: هر پروژه را با کوچک‌ترین نسخهٔ کارآمد شروع کنید و سپس تست و قابلیت‌ها را اضافه کنید.","مثال «WebSocket Chat Server» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای پروژه‌های شبکه‌ای و همگام از context، timeout و مدیریت خطا استفاده کنید."],
        "// WebSocket Chat Server\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"chat server broadcasts messages to clients\")\n}",
        "chat server broadcasts messages to clients",
        "پروژه را در packageهای کوچک تقسیم کنید و برای هر بخش تست بنویسید.");

    add(919, "TCP Chat Application", "در این درس «TCP Chat Application» را در Go بررسی می‌کنیم. این بخش پروژه‌های عملی از ماشین‌حساب و CLI تا سرور HTTP، REST API، WebSocket، worker pool و microservice را پوشش می‌دهد.",
        ["TCP Chat Application: هر پروژه را با کوچک‌ترین نسخهٔ کارآمد شروع کنید و سپس تست و قابلیت‌ها را اضافه کنید.","مثال «TCP Chat Application» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای پروژه‌های شبکه‌ای و همگام از context، timeout و مدیریت خطا استفاده کنید."],
        "// TCP Chat Application\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"chat server broadcasts messages to clients\")\n}",
        "chat server broadcasts messages to clients",
        "پروژه را در packageهای کوچک تقسیم کنید و برای هر بخش تست بنویسید.");

    add(920, "URL Shortener", "در این درس «URL Shortener» را در Go بررسی می‌کنیم. این بخش پروژه‌های عملی از ماشین‌حساب و CLI تا سرور HTTP، REST API، WebSocket، worker pool و microservice را پوشش می‌دهد.",
        ["URL Shortener: هر پروژه را با کوچک‌ترین نسخهٔ کارآمد شروع کنید و سپس تست و قابلیت‌ها را اضافه کنید.","مثال «URL Shortener» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای پروژه‌های شبکه‌ای و همگام از context، timeout و مدیریت خطا استفاده کنید."],
        "// URL Shortener\npackage main\n\nimport (\n    \"fmt\"\n    \"net/url\"\n)\n\nfunc main() {\n    u, _ := url.Parse(\"https://example.com/a\")\n    fmt.Println(u.Path)\n}",
        "/a",
        "پروژه را در packageهای کوچک تقسیم کنید و برای هر بخش تست بنویسید.");

    add(921, "Task Management API", "در این درس «Task Management API» را در Go بررسی می‌کنیم. این بخش پروژه‌های عملی از ماشین‌حساب و CLI تا سرور HTTP، REST API، WebSocket، worker pool و microservice را پوشش می‌دهد.",
        ["Task Management API: هر پروژه را با کوچک‌ترین نسخهٔ کارآمد شروع کنید و سپس تست و قابلیت‌ها را اضافه کنید.","مثال «Task Management API» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای پروژه‌های شبکه‌ای و همگام از context، timeout و مدیریت خطا استفاده کنید."],
        "// Task Management API\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    mux := http.NewServeMux()\n    mux.HandleFunc(\"GET /tasks\", func(w http.ResponseWriter, r *http.Request) {\n        w.Write([]byte(\"[]\"))\n    })\n    fmt.Println(\"REST API ready\")\n}",
        "REST API ready",
        "پروژه را در packageهای کوچک تقسیم کنید و برای هر بخش تست بنویسید.");

    add(922, "Worker Pool Application", "در این درس «Worker Pool Application» را در Go بررسی می‌کنیم. این بخش پروژه‌های عملی از ماشین‌حساب و CLI تا سرور HTTP، REST API، WebSocket، worker pool و microservice را پوشش می‌دهد.",
        ["Worker Pool Application: هر پروژه را با کوچک‌ترین نسخهٔ کارآمد شروع کنید و سپس تست و قابلیت‌ها را اضافه کنید.","مثال «Worker Pool Application» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای پروژه‌های شبکه‌ای و همگام از context، timeout و مدیریت خطا استفاده کنید."],
        "// Worker Pool Application\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc main() {\n    var wg sync.WaitGroup\n    results := make(chan int, 3)\n    for i := 1; i <= 3; i++ {\n        wg.Add(1)\n        go func(n int) {\n            defer wg.Done()\n            results <- n * n\n        }(i)\n    }\n    wg.Wait()\n    close(results)\n    total := 0\n    for v := range results {\n        total += v\n    }\n    fmt.Println(total)\n}",
        "14",
        "پروژه را در packageهای کوچک تقسیم کنید و برای هر بخش تست بنویسید.");

    add(923, "Concurrent File Processor", "در این درس «Concurrent File Processor» را در Go بررسی می‌کنیم. این بخش پروژه‌های عملی از ماشین‌حساب و CLI تا سرور HTTP، REST API، WebSocket، worker pool و microservice را پوشش می‌دهد.",
        ["Concurrent File Processor: هر پروژه را با کوچک‌ترین نسخهٔ کارآمد شروع کنید و سپس تست و قابلیت‌ها را اضافه کنید.","مثال «Concurrent File Processor» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای پروژه‌های شبکه‌ای و همگام از context، timeout و مدیریت خطا استفاده کنید."],
        "// Concurrent File Processor\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc main() {\n    var wg sync.WaitGroup\n    results := make(chan int, 3)\n    for i := 1; i <= 3; i++ {\n        wg.Add(1)\n        go func(n int) {\n            defer wg.Done()\n            results <- n * n\n        }(i)\n    }\n    wg.Wait()\n    close(results)\n    total := 0\n    for v := range results {\n        total += v\n    }\n    fmt.Println(total)\n}",
        "14",
        "پروژه را در packageهای کوچک تقسیم کنید و برای هر بخش تست بنویسید.");

    add(924, "Microservice Application", "در این درس «Microservice Application» را در Go بررسی می‌کنیم. این بخش پروژه‌های عملی از ماشین‌حساب و CLI تا سرور HTTP، REST API، WebSocket، worker pool و microservice را پوشش می‌دهد.",
        ["Microservice Application: هر پروژه را با کوچک‌ترین نسخهٔ کارآمد شروع کنید و سپس تست و قابلیت‌ها را اضافه کنید.","مثال «Microservice Application» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای پروژه‌های شبکه‌ای و همگام از context، timeout و مدیریت خطا استفاده کنید."],
        "// Microservice Application\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc main() {\n    var wg sync.WaitGroup\n    results := make(chan int, 3)\n    for i := 1; i <= 3; i++ {\n        wg.Add(1)\n        go func(n int) {\n            defer wg.Done()\n            results <- n * n\n        }(i)\n    }\n    wg.Wait()\n    close(results)\n    total := 0\n    for v := range results {\n        total += v\n    }\n    fmt.Println(total)\n}",
        "14",
        "پروژه را در packageهای کوچک تقسیم کنید و برای هر بخش تست بنویسید.");

    add(925, "Go Package Development", "در این درس «Go Package Development» را در Go بررسی می‌کنیم. این بخش پروژه‌های عملی از ماشین‌حساب و CLI تا سرور HTTP، REST API، WebSocket، worker pool و microservice را پوشش می‌دهد.",
        ["Go Package Development: هر پروژه را با کوچک‌ترین نسخهٔ کارآمد شروع کنید و سپس تست و قابلیت‌ها را اضافه کنید.","مثال «Go Package Development» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای پروژه‌های شبکه‌ای و همگام از context، timeout و مدیریت خطا استفاده کنید."],
        "// Go Package Development\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"export small, documented APIs\")\n}",
        "export small, documented APIs",
        "پروژه را در packageهای کوچک تقسیم کنید و برای هر بخش تست بنویسید.");

})();
