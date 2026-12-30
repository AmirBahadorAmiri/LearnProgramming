(function () {
    const add = goGroup("Go Performance and Memory");

    add(795, "Go Performance", "در این درس «Go Performance» را در Go بررسی می‌کنیم. این بخش پروفایل CPU/حافظه/goroutine، pprof، trace، benchmark، تخصیص حافظه، GC و escape analysis را توضیح می‌دهد.",
        ["Go Performance: قبل از بهینه‌سازی اندازه‌گیری کنید؛ benchmark و pprof شواهد لازم را فراهم می‌کنند.","مثال «Go Performance» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","کاهش allocation، استفادهٔ درست از buffer و شناخت stack/heap و GC به کارایی کمک می‌کند."],
        "// Go Performance\npackage main\n\nimport (\n    \"fmt\"\n    \"runtime/pprof\"\n)\n\nfunc main() {\n    fmt.Println(pprof.Profiles().Len() > 0)\n}",
        "true",
        "بهینه‌سازی زودهنگام را کنار بگذارید و هر تغییر را با benchmark قبل/بعد بسنجید.");

    add(796, "Performance Optimization", "در این درس «Performance Optimization» را در Go بررسی می‌کنیم. این بخش پروفایل CPU/حافظه/goroutine، pprof، trace، benchmark، تخصیص حافظه، GC و escape analysis را توضیح می‌دهد.",
        ["Performance Optimization: قبل از بهینه‌سازی اندازه‌گیری کنید؛ benchmark و pprof شواهد لازم را فراهم می‌کنند.","مثال «Performance Optimization» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","کاهش allocation، استفادهٔ درست از buffer و شناخت stack/heap و GC به کارایی کمک می‌کند."],
        "// Performance Optimization\npackage main\n\nimport (\n    \"fmt\"\n    \"runtime/pprof\"\n)\n\nfunc main() {\n    fmt.Println(pprof.Profiles().Len() > 0)\n}",
        "true",
        "بهینه‌سازی زودهنگام را کنار بگذارید و هر تغییر را با benchmark قبل/بعد بسنجید.");

    add(797, "Profiling", "در این درس «Profiling» را در Go بررسی می‌کنیم. این بخش پروفایل CPU/حافظه/goroutine، pprof، trace، benchmark، تخصیص حافظه، GC و escape analysis را توضیح می‌دهد.",
        ["Profiling: قبل از بهینه‌سازی اندازه‌گیری کنید؛ benchmark و pprof شواهد لازم را فراهم می‌کنند.","مثال «Profiling» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","کاهش allocation، استفادهٔ درست از buffer و شناخت stack/heap و GC به کارایی کمک می‌کند."],
        "// Profiling\npackage main\n\nimport (\n    \"fmt\"\n    \"runtime/pprof\"\n)\n\nfunc main() {\n    fmt.Println(pprof.Profiles().Len() > 0)\n}",
        "true",
        "بهینه‌سازی زودهنگام را کنار بگذارید و هر تغییر را با benchmark قبل/بعد بسنجید.");

    add(798, "CPU Profiling", "در این درس «CPU Profiling» را در Go بررسی می‌کنیم. این بخش پروفایل CPU/حافظه/goroutine، pprof، trace، benchmark، تخصیص حافظه، GC و escape analysis را توضیح می‌دهد.",
        ["CPU Profiling: قبل از بهینه‌سازی اندازه‌گیری کنید؛ benchmark و pprof شواهد لازم را فراهم می‌کنند.","مثال «CPU Profiling» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","کاهش allocation، استفادهٔ درست از buffer و شناخت stack/heap و GC به کارایی کمک می‌کند."],
        "// CPU Profiling\npackage main\n\n// فعال‌سازی پروفایل HTTP:\n// import _ \"net/http/pprof\"\n// http.ListenAndServe(\":6060\", nil)\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"pprof endpoint: /debug/pprof/\")\n}",
        "pprof endpoint: /debug/pprof/",
        "بهینه‌سازی زودهنگام را کنار بگذارید و هر تغییر را با benchmark قبل/بعد بسنجید.");

    add(799, "Memory Profiling", "در این درس «Memory Profiling» را در Go بررسی می‌کنیم. این بخش پروفایل CPU/حافظه/goroutine، pprof، trace، benchmark، تخصیص حافظه، GC و escape analysis را توضیح می‌دهد.",
        ["Memory Profiling: قبل از بهینه‌سازی اندازه‌گیری کنید؛ benchmark و pprof شواهد لازم را فراهم می‌کنند.","مثال «Memory Profiling» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","کاهش allocation، استفادهٔ درست از buffer و شناخت stack/heap و GC به کارایی کمک می‌کند."],
        "// Memory Profiling\npackage main\n\n// فعال‌سازی پروفایل HTTP:\n// import _ \"net/http/pprof\"\n// http.ListenAndServe(\":6060\", nil)\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"pprof endpoint: /debug/pprof/\")\n}",
        "pprof endpoint: /debug/pprof/",
        "بهینه‌سازی زودهنگام را کنار بگذارید و هر تغییر را با benchmark قبل/بعد بسنجید.");

    add(800, "Heap Profiling", "در این درس «Heap Profiling» را در Go بررسی می‌کنیم. این بخش پروفایل CPU/حافظه/goroutine، pprof، trace، benchmark، تخصیص حافظه، GC و escape analysis را توضیح می‌دهد.",
        ["Heap Profiling: قبل از بهینه‌سازی اندازه‌گیری کنید؛ benchmark و pprof شواهد لازم را فراهم می‌کنند.","مثال «Heap Profiling» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","کاهش allocation، استفادهٔ درست از buffer و شناخت stack/heap و GC به کارایی کمک می‌کند."],
        "// Heap Profiling\npackage main\n\n// فعال‌سازی پروفایل HTTP:\n// import _ \"net/http/pprof\"\n// http.ListenAndServe(\":6060\", nil)\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"pprof endpoint: /debug/pprof/\")\n}",
        "pprof endpoint: /debug/pprof/",
        "بهینه‌سازی زودهنگام را کنار بگذارید و هر تغییر را با benchmark قبل/بعد بسنجید.");

    add(801, "Goroutine Profiling", "در این درس «Goroutine Profiling» را در Go بررسی می‌کنیم. این بخش پروفایل CPU/حافظه/goroutine، pprof، trace، benchmark، تخصیص حافظه، GC و escape analysis را توضیح می‌دهد.",
        ["Goroutine Profiling: قبل از بهینه‌سازی اندازه‌گیری کنید؛ benchmark و pprof شواهد لازم را فراهم می‌کنند.","مثال «Goroutine Profiling» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","کاهش allocation، استفادهٔ درست از buffer و شناخت stack/heap و GC به کارایی کمک می‌کند."],
        "// Goroutine Profiling\npackage main\n\n// فعال‌سازی پروفایل HTTP:\n// import _ \"net/http/pprof\"\n// http.ListenAndServe(\":6060\", nil)\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"pprof endpoint: /debug/pprof/\")\n}",
        "pprof endpoint: /debug/pprof/",
        "بهینه‌سازی زودهنگام را کنار بگذارید و هر تغییر را با benchmark قبل/بعد بسنجید.");

    add(802, "Block Profiling", "در این درس «Block Profiling» را در Go بررسی می‌کنیم. این بخش پروفایل CPU/حافظه/goroutine، pprof، trace، benchmark، تخصیص حافظه، GC و escape analysis را توضیح می‌دهد.",
        ["Block Profiling: قبل از بهینه‌سازی اندازه‌گیری کنید؛ benchmark و pprof شواهد لازم را فراهم می‌کنند.","مثال «Block Profiling» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","کاهش allocation، استفادهٔ درست از buffer و شناخت stack/heap و GC به کارایی کمک می‌کند."],
        "// Block Profiling\npackage main\n\n// فعال‌سازی پروفایل HTTP:\n// import _ \"net/http/pprof\"\n// http.ListenAndServe(\":6060\", nil)\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"pprof endpoint: /debug/pprof/\")\n}",
        "pprof endpoint: /debug/pprof/",
        "بهینه‌سازی زودهنگام را کنار بگذارید و هر تغییر را با benchmark قبل/بعد بسنجید.");

    add(803, "Mutex Profiling", "در این درس «Mutex Profiling» را در Go بررسی می‌کنیم. این بخش پروفایل CPU/حافظه/goroutine، pprof، trace، benchmark، تخصیص حافظه، GC و escape analysis را توضیح می‌دهد.",
        ["Mutex Profiling: قبل از بهینه‌سازی اندازه‌گیری کنید؛ benchmark و pprof شواهد لازم را فراهم می‌کنند.","مثال «Mutex Profiling» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","کاهش allocation، استفادهٔ درست از buffer و شناخت stack/heap و GC به کارایی کمک می‌کند."],
        "// Mutex Profiling\npackage main\n\n// فعال‌سازی پروفایل HTTP:\n// import _ \"net/http/pprof\"\n// http.ListenAndServe(\":6060\", nil)\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"pprof endpoint: /debug/pprof/\")\n}",
        "pprof endpoint: /debug/pprof/",
        "بهینه‌سازی زودهنگام را کنار بگذارید و هر تغییر را با benchmark قبل/بعد بسنجید.");

    add(804, "pprof", "در این درس «pprof» را در Go بررسی می‌کنیم. این بخش پروفایل CPU/حافظه/goroutine، pprof، trace، benchmark، تخصیص حافظه، GC و escape analysis را توضیح می‌دهد.",
        ["pprof: قبل از بهینه‌سازی اندازه‌گیری کنید؛ benchmark و pprof شواهد لازم را فراهم می‌کنند.","مثال «pprof» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","کاهش allocation، استفادهٔ درست از buffer و شناخت stack/heap و GC به کارایی کمک می‌کند."],
        "// pprof\npackage main\n\nimport (\n    \"fmt\"\n    \"runtime/pprof\"\n)\n\nfunc main() {\n    fmt.Println(pprof.Profiles().Len() > 0)\n}",
        "true",
        "بهینه‌سازی زودهنگام را کنار بگذارید و هر تغییر را با benchmark قبل/بعد بسنجید.");

    add(805, "runtime/pprof", "در این درس «runtime/pprof» را در Go بررسی می‌کنیم. این بخش پروفایل CPU/حافظه/goroutine، pprof، trace، benchmark، تخصیص حافظه، GC و escape analysis را توضیح می‌دهد.",
        ["runtime/pprof: قبل از بهینه‌سازی اندازه‌گیری کنید؛ benchmark و pprof شواهد لازم را فراهم می‌کنند.","مثال «runtime/pprof» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","کاهش allocation، استفادهٔ درست از buffer و شناخت stack/heap و GC به کارایی کمک می‌کند."],
        "// runtime/pprof\npackage main\n\nimport (\n    \"fmt\"\n    \"runtime/pprof\"\n)\n\nfunc main() {\n    fmt.Println(pprof.Profiles().Len() > 0)\n}",
        "true",
        "بهینه‌سازی زودهنگام را کنار بگذارید و هر تغییر را با benchmark قبل/بعد بسنجید.");

    add(806, "net/http/pprof", "در این درس «net/http/pprof» را در Go بررسی می‌کنیم. این بخش پروفایل CPU/حافظه/goroutine، pprof، trace، benchmark، تخصیص حافظه، GC و escape analysis را توضیح می‌دهد.",
        ["net/http/pprof: قبل از بهینه‌سازی اندازه‌گیری کنید؛ benchmark و pprof شواهد لازم را فراهم می‌کنند.","مثال «net/http/pprof» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","کاهش allocation، استفادهٔ درست از buffer و شناخت stack/heap و GC به کارایی کمک می‌کند."],
        "// net/http/pprof\npackage main\n\nimport (\n    \"fmt\"\n    \"runtime/pprof\"\n)\n\nfunc main() {\n    fmt.Println(pprof.Profiles().Len() > 0)\n}",
        "true",
        "بهینه‌سازی زودهنگام را کنار بگذارید و هر تغییر را با benchmark قبل/بعد بسنجید.");

    add(807, "Execution Tracing", "در این درس «Execution Tracing» را در Go بررسی می‌کنیم. این بخش پروفایل CPU/حافظه/goroutine، pprof، trace، benchmark، تخصیص حافظه، GC و escape analysis را توضیح می‌دهد.",
        ["Execution Tracing: قبل از بهینه‌سازی اندازه‌گیری کنید؛ benchmark و pprof شواهد لازم را فراهم می‌کنند.","مثال «Execution Tracing» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","کاهش allocation، استفادهٔ درست از buffer و شناخت stack/heap و GC به کارایی کمک می‌کند."],
        "// Execution Tracing\npackage main\n\n// اجرای trace:\n// go test -trace trace.out\n// go tool trace trace.out\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"trace shows scheduler activity\")\n}",
        "trace shows scheduler activity",
        "بهینه‌سازی زودهنگام را کنار بگذارید و هر تغییر را با benchmark قبل/بعد بسنجید.");

    add(808, "Go Trace", "در این درس «Go Trace» را در Go بررسی می‌کنیم. این بخش پروفایل CPU/حافظه/goroutine، pprof، trace، benchmark، تخصیص حافظه، GC و escape analysis را توضیح می‌دهد.",
        ["Go Trace: قبل از بهینه‌سازی اندازه‌گیری کنید؛ benchmark و pprof شواهد لازم را فراهم می‌کنند.","مثال «Go Trace» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","کاهش allocation، استفادهٔ درست از buffer و شناخت stack/heap و GC به کارایی کمک می‌کند."],
        "// Go Trace\npackage main\n\n// اجرای trace:\n// go test -trace trace.out\n// go tool trace trace.out\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"trace shows scheduler activity\")\n}",
        "trace shows scheduler activity",
        "بهینه‌سازی زودهنگام را کنار بگذارید و هر تغییر را با benchmark قبل/بعد بسنجید.");

    add(809, "runtime/trace", "در این درس «runtime/trace» را در Go بررسی می‌کنیم. این بخش پروفایل CPU/حافظه/goroutine، pprof، trace، benchmark، تخصیص حافظه، GC و escape analysis را توضیح می‌دهد.",
        ["runtime/trace: قبل از بهینه‌سازی اندازه‌گیری کنید؛ benchmark و pprof شواهد لازم را فراهم می‌کنند.","مثال «runtime/trace» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","کاهش allocation، استفادهٔ درست از buffer و شناخت stack/heap و GC به کارایی کمک می‌کند."],
        "// runtime/trace\npackage main\n\n// اجرای trace:\n// go test -trace trace.out\n// go tool trace trace.out\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"trace shows scheduler activity\")\n}",
        "trace shows scheduler activity",
        "بهینه‌سازی زودهنگام را کنار بگذارید و هر تغییر را با benchmark قبل/بعد بسنجید.");

    add(810, "Benchmarking", "در این درس «Benchmarking» را در Go بررسی می‌کنیم. این بخش پروفایل CPU/حافظه/goroutine، pprof، trace، benchmark، تخصیص حافظه، GC و escape analysis را توضیح می‌دهد.",
        ["Benchmarking: قبل از بهینه‌سازی اندازه‌گیری کنید؛ benchmark و pprof شواهد لازم را فراهم می‌کنند.","مثال «Benchmarking» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","کاهش allocation، استفادهٔ درست از buffer و شناخت stack/heap و GC به کارایی کمک می‌کند."],
        "// Benchmarking\npackage main\n\nimport (\n    \"fmt\"\n    \"runtime\"\n)\n\nfunc main() {\n    var m runtime.MemStats\n    runtime.ReadMemStats(&m)\n    fmt.Println(m.Alloc >= 0)\n}",
        "true",
        "بهینه‌سازی زودهنگام را کنار بگذارید و هر تغییر را با benchmark قبل/بعد بسنجید.");

    add(811, "Memory Allocation", "در این درس «Memory Allocation» را در Go بررسی می‌کنیم. این بخش پروفایل CPU/حافظه/goroutine، pprof، trace، benchmark، تخصیص حافظه، GC و escape analysis را توضیح می‌دهد.",
        ["Memory Allocation: قبل از بهینه‌سازی اندازه‌گیری کنید؛ benchmark و pprof شواهد لازم را فراهم می‌کنند.","مثال «Memory Allocation» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","کاهش allocation، استفادهٔ درست از buffer و شناخت stack/heap و GC به کارایی کمک می‌کند."],
        "// Memory Allocation\npackage main\n\nimport (\n    \"fmt\"\n    \"runtime\"\n)\n\nfunc main() {\n    var m runtime.MemStats\n    runtime.ReadMemStats(&m)\n    fmt.Println(m.Alloc >= 0)\n}",
        "true",
        "بهینه‌سازی زودهنگام را کنار بگذارید و هر تغییر را با benchmark قبل/بعد بسنجید.");

    add(812, "Garbage Collection", "در این درس «Garbage Collection» را در Go بررسی می‌کنیم. این بخش پروفایل CPU/حافظه/goroutine، pprof، trace، benchmark، تخصیص حافظه، GC و escape analysis را توضیح می‌دهد.",
        ["Garbage Collection: قبل از بهینه‌سازی اندازه‌گیری کنید؛ benchmark و pprof شواهد لازم را فراهم می‌کنند.","مثال «Garbage Collection» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","کاهش allocation، استفادهٔ درست از buffer و شناخت stack/heap و GC به کارایی کمک می‌کند."],
        "// Garbage Collection\npackage main\n\nimport (\n    \"fmt\"\n    \"runtime\"\n)\n\nfunc main() {\n    var m runtime.MemStats\n    runtime.ReadMemStats(&m)\n    fmt.Println(m.Alloc >= 0)\n}",
        "true",
        "بهینه‌سازی زودهنگام را کنار بگذارید و هر تغییر را با benchmark قبل/بعد بسنجید.");

    add(813, "Garbage Collector Tuning", "در این درس «Garbage Collector Tuning» را در Go بررسی می‌کنیم. این بخش پروفایل CPU/حافظه/goroutine، pprof، trace، benchmark، تخصیص حافظه، GC و escape analysis را توضیح می‌دهد.",
        ["Garbage Collector Tuning: قبل از بهینه‌سازی اندازه‌گیری کنید؛ benchmark و pprof شواهد لازم را فراهم می‌کنند.","مثال «Garbage Collector Tuning» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","کاهش allocation، استفادهٔ درست از buffer و شناخت stack/heap و GC به کارایی کمک می‌کند."],
        "// Garbage Collector Tuning\npackage main\n\nimport (\n    \"fmt\"\n    \"runtime\"\n)\n\nfunc main() {\n    var m runtime.MemStats\n    runtime.ReadMemStats(&m)\n    fmt.Println(m.Alloc >= 0)\n}",
        "true",
        "بهینه‌سازی زودهنگام را کنار بگذارید و هر تغییر را با benchmark قبل/بعد بسنجید.");

    add(814, "Escape Analysis", "در این درس «Escape Analysis» را در Go بررسی می‌کنیم. این بخش پروفایل CPU/حافظه/goroutine، pprof، trace، benchmark، تخصیص حافظه، GC و escape analysis را توضیح می‌دهد.",
        ["Escape Analysis: قبل از بهینه‌سازی اندازه‌گیری کنید؛ benchmark و pprof شواهد لازم را فراهم می‌کنند.","مثال «Escape Analysis» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","کاهش allocation، استفادهٔ درست از buffer و شناخت stack/heap و GC به کارایی کمک می‌کند."],
        "// Escape Analysis\npackage main\n\nimport (\n    \"fmt\"\n    \"runtime\"\n)\n\nfunc main() {\n    var m runtime.MemStats\n    runtime.ReadMemStats(&m)\n    fmt.Println(m.Alloc >= 0)\n}",
        "true",
        "بهینه‌سازی زودهنگام را کنار بگذارید و هر تغییر را با benchmark قبل/بعد بسنجید.");

    add(815, "Stack Allocation", "در این درس «Stack Allocation» را در Go بررسی می‌کنیم. این بخش پروفایل CPU/حافظه/goroutine، pprof، trace، benchmark، تخصیص حافظه، GC و escape analysis را توضیح می‌دهد.",
        ["Stack Allocation: قبل از بهینه‌سازی اندازه‌گیری کنید؛ benchmark و pprof شواهد لازم را فراهم می‌کنند.","مثال «Stack Allocation» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","کاهش allocation، استفادهٔ درست از buffer و شناخت stack/heap و GC به کارایی کمک می‌کند."],
        "// Stack Allocation\npackage main\n\nimport (\n    \"fmt\"\n    \"runtime\"\n)\n\nfunc main() {\n    var m runtime.MemStats\n    runtime.ReadMemStats(&m)\n    fmt.Println(m.Alloc >= 0)\n}",
        "true",
        "بهینه‌سازی زودهنگام را کنار بگذارید و هر تغییر را با benchmark قبل/بعد بسنجید.");

    add(816, "Heap Allocation", "در این درس «Heap Allocation» را در Go بررسی می‌کنیم. این بخش پروفایل CPU/حافظه/goroutine، pprof، trace، benchmark، تخصیص حافظه، GC و escape analysis را توضیح می‌دهد.",
        ["Heap Allocation: قبل از بهینه‌سازی اندازه‌گیری کنید؛ benchmark و pprof شواهد لازم را فراهم می‌کنند.","مثال «Heap Allocation» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","کاهش allocation، استفادهٔ درست از buffer و شناخت stack/heap و GC به کارایی کمک می‌کند."],
        "// Heap Allocation\npackage main\n\nimport (\n    \"fmt\"\n    \"runtime\"\n)\n\nfunc main() {\n    var m runtime.MemStats\n    runtime.ReadMemStats(&m)\n    fmt.Println(m.Alloc >= 0)\n}",
        "true",
        "بهینه‌سازی زودهنگام را کنار بگذارید و هر تغییر را با benchmark قبل/بعد بسنجید.");

    add(817, "Memory Layout", "در این درس «Memory Layout» را در Go بررسی می‌کنیم. این بخش پروفایل CPU/حافظه/goroutine، pprof، trace، benchmark، تخصیص حافظه، GC و escape analysis را توضیح می‌دهد.",
        ["Memory Layout: قبل از بهینه‌سازی اندازه‌گیری کنید؛ benchmark و pprof شواهد لازم را فراهم می‌کنند.","مثال «Memory Layout» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","کاهش allocation، استفادهٔ درست از buffer و شناخت stack/heap و GC به کارایی کمک می‌کند."],
        "// Memory Layout\npackage main\n\nimport (\n    \"fmt\"\n    \"runtime\"\n)\n\nfunc main() {\n    var m runtime.MemStats\n    runtime.ReadMemStats(&m)\n    fmt.Println(m.Alloc >= 0)\n}",
        "true",
        "بهینه‌سازی زودهنگام را کنار بگذارید و هر تغییر را با benchmark قبل/بعد بسنجید.");

    add(818, "Memory Optimization", "در این درس «Memory Optimization» را در Go بررسی می‌کنیم. این بخش پروفایل CPU/حافظه/goroutine، pprof، trace، benchmark، تخصیص حافظه، GC و escape analysis را توضیح می‌دهد.",
        ["Memory Optimization: قبل از بهینه‌سازی اندازه‌گیری کنید؛ benchmark و pprof شواهد لازم را فراهم می‌کنند.","مثال «Memory Optimization» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","کاهش allocation، استفادهٔ درست از buffer و شناخت stack/heap و GC به کارایی کمک می‌کند."],
        "// Memory Optimization\npackage main\n\nimport (\n    \"fmt\"\n    \"runtime\"\n)\n\nfunc main() {\n    var m runtime.MemStats\n    runtime.ReadMemStats(&m)\n    fmt.Println(m.Alloc >= 0)\n}",
        "true",
        "بهینه‌سازی زودهنگام را کنار بگذارید و هر تغییر را با benchmark قبل/بعد بسنجید.");

    add(819, "Performance Best Practices", "در این درس «Performance Best Practices» را در Go بررسی می‌کنیم. این بخش پروفایل CPU/حافظه/goroutine، pprof، trace، benchmark، تخصیص حافظه، GC و escape analysis را توضیح می‌دهد.",
        ["Performance Best Practices: قبل از بهینه‌سازی اندازه‌گیری کنید؛ benchmark و pprof شواهد لازم را فراهم می‌کنند.","مثال «Performance Best Practices» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","کاهش allocation، استفادهٔ درست از buffer و شناخت stack/heap و GC به کارایی کمک می‌کند."],
        "// Performance Best Practices\npackage main\n\nimport (\n    \"fmt\"\n    \"runtime/pprof\"\n)\n\nfunc main() {\n    fmt.Println(pprof.Profiles().Len() > 0)\n}",
        "true",
        "بهینه‌سازی زودهنگام را کنار بگذارید و هر تغییر را با benchmark قبل/بعد بسنجید.");

})();
