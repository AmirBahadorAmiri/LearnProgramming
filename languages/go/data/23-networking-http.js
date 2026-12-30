(function () {
    const add = goGroup("Go Networking and HTTP");

    add(660, "Go Networking", "در این درس «Go Networking» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["Go Networking: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «Go Networking» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// Go Networking\npackage main\n\nimport (\n    \"fmt\"\n    \"net\"\n)\n\nfunc main() {\n    addr, _ := net.ResolveTCPAddr(\"tcp\", \"127.0.0.1:8080\")\n    fmt.Println(addr.Network(), addr.Port)\n}",
        "tcp 8080",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(661, "Network Programming", "در این درس «Network Programming» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["Network Programming: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «Network Programming» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// Network Programming\npackage main\n\nimport (\n    \"fmt\"\n    \"net\"\n)\n\nfunc main() {\n    addr, _ := net.ResolveTCPAddr(\"tcp\", \"127.0.0.1:8080\")\n    fmt.Println(addr.Network(), addr.Port)\n}",
        "tcp 8080",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(662, "TCP Networking", "در این درس «TCP Networking» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["TCP Networking: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «TCP Networking» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// TCP Networking\npackage main\n\nimport (\n    \"fmt\"\n    \"net\"\n)\n\nfunc main() {\n    addr, _ := net.ResolveTCPAddr(\"tcp\", \"127.0.0.1:8080\")\n    fmt.Println(addr.Network(), addr.Port)\n}",
        "tcp 8080",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(663, "UDP Networking", "در این درس «UDP Networking» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["UDP Networking: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «UDP Networking» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// UDP Networking\npackage main\n\nimport (\n    \"fmt\"\n    \"net\"\n)\n\nfunc main() {\n    addr, _ := net.ResolveTCPAddr(\"tcp\", \"127.0.0.1:8080\")\n    fmt.Println(addr.Network(), addr.Port)\n}",
        "tcp 8080",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(664, "IP Addresses", "در این درس «IP Addresses» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["IP Addresses: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «IP Addresses» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// IP Addresses\npackage main\n\nimport (\n    \"fmt\"\n    \"net\"\n)\n\nfunc main() {\n    addr, _ := net.ResolveTCPAddr(\"tcp\", \"127.0.0.1:8080\")\n    fmt.Println(addr.Network(), addr.Port)\n}",
        "tcp 8080",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(665, "DNS Lookup", "در این درس «DNS Lookup» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["DNS Lookup: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «DNS Lookup» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// DNS Lookup\npackage main\n\nimport (\n    \"fmt\"\n    \"net\"\n)\n\nfunc main() {\n    addr, _ := net.ResolveTCPAddr(\"tcp\", \"127.0.0.1:8080\")\n    fmt.Println(addr.Network(), addr.Port)\n}",
        "tcp 8080",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(666, "Network Connections", "در این درس «Network Connections» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["Network Connections: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «Network Connections» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// Network Connections\npackage main\n\nimport (\n    \"fmt\"\n    \"net\"\n)\n\nfunc main() {\n    addr, _ := net.ResolveTCPAddr(\"tcp\", \"127.0.0.1:8080\")\n    fmt.Println(addr.Network(), addr.Port)\n}",
        "tcp 8080",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(667, "net.Dial", "در این درس «net.Dial» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["net.Dial: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «net.Dial» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// net.Dial\npackage main\n\nimport (\n    \"fmt\"\n    \"net\"\n)\n\nfunc main() {\n    addr, _ := net.ResolveTCPAddr(\"tcp\", \"127.0.0.1:8080\")\n    fmt.Println(addr.Network(), addr.Port)\n}",
        "tcp 8080",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(668, "net.Listen", "در این درس «net.Listen» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["net.Listen: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «net.Listen» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// net.Listen\npackage main\n\nimport (\n    \"fmt\"\n    \"net\"\n)\n\nfunc main() {\n    addr, _ := net.ResolveTCPAddr(\"tcp\", \"127.0.0.1:8080\")\n    fmt.Println(addr.Network(), addr.Port)\n}",
        "tcp 8080",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(669, "net.Conn", "در این درس «net.Conn» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["net.Conn: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «net.Conn» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// net.Conn\npackage main\n\nimport (\n    \"fmt\"\n    \"net\"\n)\n\nfunc main() {\n    addr, _ := net.ResolveTCPAddr(\"tcp\", \"127.0.0.1:8080\")\n    fmt.Println(addr.Network(), addr.Port)\n}",
        "tcp 8080",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(670, "Socket Programming", "در این درس «Socket Programming» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["Socket Programming: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «Socket Programming» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// Socket Programming\npackage main\n\nimport (\n    \"fmt\"\n    \"net\"\n)\n\nfunc main() {\n    addr, _ := net.ResolveTCPAddr(\"tcp\", \"127.0.0.1:8080\")\n    fmt.Println(addr.Network(), addr.Port)\n}",
        "tcp 8080",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(671, "HTTP Protocol", "در این درس «HTTP Protocol» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["HTTP Protocol: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «HTTP Protocol» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// HTTP Protocol\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n    \"time\"\n)\n\nfunc main() {\n    client := &http.Client{Timeout: 2 * time.Second}\n    req, _ := http.NewRequest(\"GET\", \"https://example.com\", nil)\n    req.Header.Set(\"User-Agent\", \"go-course\")\n    fmt.Println(client.Timeout > 0, req.Header.Get(\"User-Agent\"))\n}",
        "true go-course",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(672, "HTTP Client", "در این درس «HTTP Client» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["HTTP Client: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «HTTP Client» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// HTTP Client\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n    \"time\"\n)\n\nfunc main() {\n    client := &http.Client{Timeout: 2 * time.Second}\n    req, _ := http.NewRequest(\"GET\", \"https://example.com\", nil)\n    req.Header.Set(\"User-Agent\", \"go-course\")\n    fmt.Println(client.Timeout > 0, req.Header.Get(\"User-Agent\"))\n}",
        "true go-course",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(673, "HTTP Requests", "در این درس «HTTP Requests» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["HTTP Requests: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «HTTP Requests» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// HTTP Requests\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n    \"time\"\n)\n\nfunc main() {\n    client := &http.Client{Timeout: 2 * time.Second}\n    req, _ := http.NewRequest(\"GET\", \"https://example.com\", nil)\n    req.Header.Set(\"User-Agent\", \"go-course\")\n    fmt.Println(client.Timeout > 0, req.Header.Get(\"User-Agent\"))\n}",
        "true go-course",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(674, "HTTP Responses", "در این درس «HTTP Responses» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["HTTP Responses: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «HTTP Responses» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// HTTP Responses\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n    \"time\"\n)\n\nfunc main() {\n    client := &http.Client{Timeout: 2 * time.Second}\n    req, _ := http.NewRequest(\"GET\", \"https://example.com\", nil)\n    req.Header.Set(\"User-Agent\", \"go-course\")\n    fmt.Println(client.Timeout > 0, req.Header.Get(\"User-Agent\"))\n}",
        "true go-course",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(675, "http.Get", "در این درس «http.Get» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["http.Get: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «http.Get» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// http.Get\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n    \"time\"\n)\n\nfunc main() {\n    client := &http.Client{Timeout: 2 * time.Second}\n    req, _ := http.NewRequest(\"GET\", \"https://example.com\", nil)\n    req.Header.Set(\"User-Agent\", \"go-course\")\n    fmt.Println(client.Timeout > 0, req.Header.Get(\"User-Agent\"))\n}",
        "true go-course",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(676, "http.Post", "در این درس «http.Post» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["http.Post: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «http.Post» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// http.Post\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n    \"time\"\n)\n\nfunc main() {\n    client := &http.Client{Timeout: 2 * time.Second}\n    req, _ := http.NewRequest(\"GET\", \"https://example.com\", nil)\n    req.Header.Set(\"User-Agent\", \"go-course\")\n    fmt.Println(client.Timeout > 0, req.Header.Get(\"User-Agent\"))\n}",
        "true go-course",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(677, "http.NewRequest", "در این درس «http.NewRequest» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["http.NewRequest: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «http.NewRequest» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// http.NewRequest\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n    \"time\"\n)\n\nfunc main() {\n    client := &http.Client{Timeout: 2 * time.Second}\n    req, _ := http.NewRequest(\"GET\", \"https://example.com\", nil)\n    req.Header.Set(\"User-Agent\", \"go-course\")\n    fmt.Println(client.Timeout > 0, req.Header.Get(\"User-Agent\"))\n}",
        "true go-course",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(678, "HTTP Headers", "در این درس «HTTP Headers» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["HTTP Headers: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «HTTP Headers» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// HTTP Headers\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n    \"time\"\n)\n\nfunc main() {\n    client := &http.Client{Timeout: 2 * time.Second}\n    req, _ := http.NewRequest(\"GET\", \"https://example.com\", nil)\n    req.Header.Set(\"User-Agent\", \"go-course\")\n    fmt.Println(client.Timeout > 0, req.Header.Get(\"User-Agent\"))\n}",
        "true go-course",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(679, "HTTP Status Codes", "در این درس «HTTP Status Codes» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["HTTP Status Codes: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «HTTP Status Codes» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// HTTP Status Codes\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n    \"time\"\n)\n\nfunc main() {\n    client := &http.Client{Timeout: 2 * time.Second}\n    req, _ := http.NewRequest(\"GET\", \"https://example.com\", nil)\n    req.Header.Set(\"User-Agent\", \"go-course\")\n    fmt.Println(client.Timeout > 0, req.Header.Get(\"User-Agent\"))\n}",
        "true go-course",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(680, "HTTP Cookies", "در این درس «HTTP Cookies» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["HTTP Cookies: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «HTTP Cookies» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// HTTP Cookies\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n    \"time\"\n)\n\nfunc main() {\n    client := &http.Client{Timeout: 2 * time.Second}\n    req, _ := http.NewRequest(\"GET\", \"https://example.com\", nil)\n    req.Header.Set(\"User-Agent\", \"go-course\")\n    fmt.Println(client.Timeout > 0, req.Header.Get(\"User-Agent\"))\n}",
        "true go-course",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(681, "HTTP Timeouts", "در این درس «HTTP Timeouts» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["HTTP Timeouts: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «HTTP Timeouts» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// HTTP Timeouts\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n    \"time\"\n)\n\nfunc main() {\n    client := &http.Client{Timeout: 2 * time.Second}\n    req, _ := http.NewRequest(\"GET\", \"https://example.com\", nil)\n    req.Header.Set(\"User-Agent\", \"go-course\")\n    fmt.Println(client.Timeout > 0, req.Header.Get(\"User-Agent\"))\n}",
        "true go-course",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(682, "HTTP Client Configuration", "در این درس «HTTP Client Configuration» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["HTTP Client Configuration: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «HTTP Client Configuration» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// HTTP Client Configuration\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n    \"time\"\n)\n\nfunc main() {\n    client := &http.Client{Timeout: 2 * time.Second}\n    req, _ := http.NewRequest(\"GET\", \"https://example.com\", nil)\n    req.Header.Set(\"User-Agent\", \"go-course\")\n    fmt.Println(client.Timeout > 0, req.Header.Get(\"User-Agent\"))\n}",
        "true go-course",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(683, "HTTP Transport", "در این درس «HTTP Transport» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["HTTP Transport: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «HTTP Transport» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// HTTP Transport\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n    \"time\"\n)\n\nfunc main() {\n    client := &http.Client{Timeout: 2 * time.Second}\n    req, _ := http.NewRequest(\"GET\", \"https://example.com\", nil)\n    req.Header.Set(\"User-Agent\", \"go-course\")\n    fmt.Println(client.Timeout > 0, req.Header.Get(\"User-Agent\"))\n}",
        "true go-course",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(684, "HTTP Server", "در این درس «HTTP Server» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["HTTP Server: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «HTTP Server» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// HTTP Server\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    mux := http.NewServeMux()\n    mux.HandleFunc(\"/hello\", func(w http.ResponseWriter, r *http.Request) {\n        w.Write([]byte(\"hello\"))\n    })\n    fmt.Println(mux != nil)\n}",
        "true",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(685, "http.ListenAndServe", "در این درس «http.ListenAndServe» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["http.ListenAndServe: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «http.ListenAndServe» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// http.ListenAndServe\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    mux := http.NewServeMux()\n    mux.HandleFunc(\"/hello\", func(w http.ResponseWriter, r *http.Request) {\n        w.Write([]byte(\"hello\"))\n    })\n    fmt.Println(mux != nil)\n}",
        "true",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(686, "http.Handle", "در این درس «http.Handle» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["http.Handle: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «http.Handle» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// http.Handle\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    mux := http.NewServeMux()\n    mux.HandleFunc(\"/hello\", func(w http.ResponseWriter, r *http.Request) {\n        w.Write([]byte(\"hello\"))\n    })\n    fmt.Println(mux != nil)\n}",
        "true",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(687, "http.HandleFunc", "در این درس «http.HandleFunc» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["http.HandleFunc: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «http.HandleFunc» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// http.HandleFunc\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    mux := http.NewServeMux()\n    mux.HandleFunc(\"/hello\", func(w http.ResponseWriter, r *http.Request) {\n        w.Write([]byte(\"hello\"))\n    })\n    fmt.Println(mux != nil)\n}",
        "true",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(688, "http.ServeMux", "در این درس «http.ServeMux» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["http.ServeMux: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «http.ServeMux» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// http.ServeMux\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    mux := http.NewServeMux()\n    mux.HandleFunc(\"/hello\", func(w http.ResponseWriter, r *http.Request) {\n        w.Write([]byte(\"hello\"))\n    })\n    fmt.Println(mux != nil)\n}",
        "true",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(689, "HTTP Routing", "در این درس «HTTP Routing» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["HTTP Routing: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «HTTP Routing» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// HTTP Routing\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    mux := http.NewServeMux()\n    mux.HandleFunc(\"/hello\", func(w http.ResponseWriter, r *http.Request) {\n        w.Write([]byte(\"hello\"))\n    })\n    fmt.Println(mux != nil)\n}",
        "true",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(690, "HTTP Middleware", "در این درس «HTTP Middleware» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["HTTP Middleware: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «HTTP Middleware» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// HTTP Middleware\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    mux := http.NewServeMux()\n    mux.HandleFunc(\"/hello\", func(w http.ResponseWriter, r *http.Request) {\n        w.Write([]byte(\"hello\"))\n    })\n    fmt.Println(mux != nil)\n}",
        "true",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(691, "Request Body", "در این درس «Request Body» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["Request Body: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «Request Body» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// Request Body\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    mux := http.NewServeMux()\n    mux.HandleFunc(\"/hello\", func(w http.ResponseWriter, r *http.Request) {\n        w.Write([]byte(\"hello\"))\n    })\n    fmt.Println(mux != nil)\n}",
        "true",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(692, "Response Writer", "در این درس «Response Writer» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["Response Writer: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «Response Writer» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// Response Writer\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    mux := http.NewServeMux()\n    mux.HandleFunc(\"/hello\", func(w http.ResponseWriter, r *http.Request) {\n        w.Write([]byte(\"hello\"))\n    })\n    fmt.Println(mux != nil)\n}",
        "true",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(693, "File Server", "در این درس «File Server» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["File Server: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «File Server» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// File Server\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    mux := http.NewServeMux()\n    mux.HandleFunc(\"/hello\", func(w http.ResponseWriter, r *http.Request) {\n        w.Write([]byte(\"hello\"))\n    })\n    fmt.Println(mux != nil)\n}",
        "true",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(694, "Static File Serving", "در این درس «Static File Serving» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["Static File Serving: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «Static File Serving» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// Static File Serving\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    mux := http.NewServeMux()\n    mux.HandleFunc(\"/hello\", func(w http.ResponseWriter, r *http.Request) {\n        w.Write([]byte(\"hello\"))\n    })\n    fmt.Println(mux != nil)\n}",
        "true",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(695, "JSON HTTP APIs", "در این درس «JSON HTTP APIs» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["JSON HTTP APIs: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «JSON HTTP APIs» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// JSON HTTP APIs\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    mux := http.NewServeMux()\n    mux.HandleFunc(\"/hello\", func(w http.ResponseWriter, r *http.Request) {\n        w.Write([]byte(\"hello\"))\n    })\n    fmt.Println(mux != nil)\n}",
        "true",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(696, "RESTful APIs", "در این درس «RESTful APIs» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["RESTful APIs: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «RESTful APIs» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// RESTful APIs\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    mux := http.NewServeMux()\n    mux.HandleFunc(\"/hello\", func(w http.ResponseWriter, r *http.Request) {\n        w.Write([]byte(\"hello\"))\n    })\n    fmt.Println(mux != nil)\n}",
        "true",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(697, "WebSocket Concepts", "در این درس «WebSocket Concepts» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["WebSocket Concepts: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «WebSocket Concepts» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// WebSocket Concepts\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http/httptest\"\n)\n\nfunc main() {\n    req := httptest.NewRequest(\"GET\", \"/health\", nil)\n    rec := httptest.NewRecorder()\n    fmt.Println(req.Method, rec.Code)\n}",
        "GET 200",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(698, "TLS and HTTPS", "در این درس «TLS and HTTPS» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["TLS and HTTPS: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «TLS and HTTPS» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// TLS and HTTPS\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http/httptest\"\n)\n\nfunc main() {\n    req := httptest.NewRequest(\"GET\", \"/health\", nil)\n    rec := httptest.NewRecorder()\n    fmt.Println(req.Method, rec.Code)\n}",
        "GET 200",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(699, "HTTP Testing", "در این درس «HTTP Testing» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["HTTP Testing: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «HTTP Testing» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// HTTP Testing\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http/httptest\"\n)\n\nfunc main() {\n    req := httptest.NewRequest(\"GET\", \"/health\", nil)\n    rec := httptest.NewRecorder()\n    fmt.Println(req.Method, rec.Code)\n}",
        "GET 200",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

    add(700, "httptest Package", "در این درس «httptest Package» را در Go بررسی می‌کنیم. این بخش TCP/UDP، آدرس IP، DNS، net.Dial/Listen، HTTP client/server، routing، middleware و httptest را توضیح می‌دهد.",
        ["httptest Package: برای برنامه‌های شبکه از context و timeout استفاده کنید و اتصال‌ها را ببندید.","مثال «httptest Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","در HTTP سمت سرور، Handler و ServeMux پایهٔ مسیریابی‌اند و middleware زنجیره‌ای از Handlerها است."],
        "// httptest Package\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http/httptest\"\n)\n\nfunc main() {\n    req := httptest.NewRequest(\"GET\", \"/health\", nil)\n    rec := httptest.NewRecorder()\n    fmt.Println(req.Method, rec.Code)\n}",
        "GET 200",
        "در کد واقعی همیشه پاسخ body را ببندید و کد وضعیت و بدنه را قبل از نوشتن تنظیم کنید.");

})();
