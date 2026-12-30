(function () {
    const add = goGroup("Go Concurrency");

    add(490, "Go Concurrency", "در این درس «Go Concurrency» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Go Concurrency: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Go Concurrency» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Go Concurrency\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc main() {\n    var wg sync.WaitGroup\n    wg.Add(1)\n    go func() {\n        defer wg.Done()\n        fmt.Println(\"worker\")\n    }()\n    wg.Wait()\n}",
        "worker",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(491, "Concurrent Programming", "در این درس «Concurrent Programming» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Concurrent Programming: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Concurrent Programming» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Concurrent Programming\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc main() {\n    var wg sync.WaitGroup\n    wg.Add(1)\n    go func() {\n        defer wg.Done()\n        fmt.Println(\"worker\")\n    }()\n    wg.Wait()\n}",
        "worker",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(492, "Parallel Programming", "در این درس «Parallel Programming» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Parallel Programming: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Parallel Programming» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Parallel Programming\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc main() {\n    var wg sync.WaitGroup\n    wg.Add(1)\n    go func() {\n        defer wg.Done()\n        fmt.Println(\"worker\")\n    }()\n    wg.Wait()\n}",
        "worker",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(493, "Goroutines", "در این درس «Goroutines» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Goroutines: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Goroutines» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Goroutines\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc main() {\n    var wg sync.WaitGroup\n    wg.Add(1)\n    go func() {\n        defer wg.Done()\n        fmt.Println(\"worker\")\n    }()\n    wg.Wait()\n}",
        "worker",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(494, "Starting Goroutines", "در این درس «Starting Goroutines» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Starting Goroutines: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Starting Goroutines» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Starting Goroutines\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc main() {\n    var wg sync.WaitGroup\n    wg.Add(1)\n    go func() {\n        defer wg.Done()\n        fmt.Println(\"worker\")\n    }()\n    wg.Wait()\n}",
        "worker",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(495, "Anonymous Goroutines", "در این درس «Anonymous Goroutines» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Anonymous Goroutines: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Anonymous Goroutines» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Anonymous Goroutines\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc main() {\n    var wg sync.WaitGroup\n    wg.Add(1)\n    go func() {\n        defer wg.Done()\n        fmt.Println(\"worker\")\n    }()\n    wg.Wait()\n}",
        "worker",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(496, "Goroutine Lifecycle", "در این درس «Goroutine Lifecycle» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Goroutine Lifecycle: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Goroutine Lifecycle» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Goroutine Lifecycle\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc main() {\n    var wg sync.WaitGroup\n    wg.Add(1)\n    go func() {\n        defer wg.Done()\n        fmt.Println(\"worker\")\n    }()\n    wg.Wait()\n}",
        "worker",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(497, "Goroutine Scheduling", "در این درس «Goroutine Scheduling» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Goroutine Scheduling: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Goroutine Scheduling» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Goroutine Scheduling\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc main() {\n    var wg sync.WaitGroup\n    wg.Add(1)\n    go func() {\n        defer wg.Done()\n        fmt.Println(\"worker\")\n    }()\n    wg.Wait()\n}",
        "worker",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(498, "Goroutine Synchronization", "در این درس «Goroutine Synchronization» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Goroutine Synchronization: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Goroutine Synchronization» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Goroutine Synchronization\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc main() {\n    var wg sync.WaitGroup\n    wg.Add(1)\n    go func() {\n        defer wg.Done()\n        fmt.Println(\"worker\")\n    }()\n    wg.Wait()\n}",
        "worker",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(499, "Go Channels", "در این درس «Go Channels» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Go Channels: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Go Channels» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Go Channels\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    ch := make(chan string, 1)\n    ch <- \"go\"\n    close(ch)\n    for v := range ch {\n        fmt.Println(v)\n    }\n}",
        "go",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(500, "Channel Declaration", "در این درس «Channel Declaration» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Channel Declaration: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Channel Declaration» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Channel Declaration\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    ch := make(chan string, 1)\n    ch <- \"go\"\n    close(ch)\n    for v := range ch {\n        fmt.Println(v)\n    }\n}",
        "go",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(501, "Channel Creation", "در این درس «Channel Creation» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Channel Creation: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Channel Creation» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Channel Creation\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    ch := make(chan string, 1)\n    ch <- \"go\"\n    close(ch)\n    for v := range ch {\n        fmt.Println(v)\n    }\n}",
        "go",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(502, "Sending Data to Channels", "در این درس «Sending Data to Channels» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Sending Data to Channels: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Sending Data to Channels» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Sending Data to Channels\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    ch := make(chan string, 1)\n    ch <- \"go\"\n    close(ch)\n    for v := range ch {\n        fmt.Println(v)\n    }\n}",
        "go",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(503, "Receiving Data from Channels", "در این درس «Receiving Data from Channels» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Receiving Data from Channels: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Receiving Data from Channels» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Receiving Data from Channels\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    ch := make(chan string, 1)\n    ch <- \"go\"\n    close(ch)\n    for v := range ch {\n        fmt.Println(v)\n    }\n}",
        "go",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(504, "Closing Channels", "در این درس «Closing Channels» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Closing Channels: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Closing Channels» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Closing Channels\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    ch := make(chan string, 1)\n    ch <- \"go\"\n    close(ch)\n    for v := range ch {\n        fmt.Println(v)\n    }\n}",
        "go",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(505, "Buffered Channels", "در این درس «Buffered Channels» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Buffered Channels: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Buffered Channels» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Buffered Channels\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    unbuffered := make(chan int)\n    go func() { unbuffered <- 7 }()\n    fmt.Println(<-unbuffered)\n\n    buffered := make(chan int, 2)\n    buffered <- 1\n    buffered <- 2\n    close(buffered)\n    fmt.Println(len(buffered), <-buffered, <-buffered)\n}",
        "7\n2 1 2",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(506, "Unbuffered Channels", "در این درس «Unbuffered Channels» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Unbuffered Channels: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Unbuffered Channels» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Unbuffered Channels\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    unbuffered := make(chan int)\n    go func() { unbuffered <- 7 }()\n    fmt.Println(<-unbuffered)\n\n    buffered := make(chan int, 2)\n    buffered <- 1\n    buffered <- 2\n    close(buffered)\n    fmt.Println(len(buffered), <-buffered, <-buffered)\n}",
        "7\n2 1 2",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(507, "Channel Direction", "در این درس «Channel Direction» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Channel Direction: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Channel Direction» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Channel Direction\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    ch := make(chan string, 1)\n    ch <- \"go\"\n    close(ch)\n    for v := range ch {\n        fmt.Println(v)\n    }\n}",
        "go",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(508, "Send-Only Channels", "در این درس «Send-Only Channels» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Send-Only Channels: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Send-Only Channels» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Send-Only Channels\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    ch := make(chan string, 1)\n    ch <- \"go\"\n    close(ch)\n    for v := range ch {\n        fmt.Println(v)\n    }\n}",
        "go",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(509, "Receive-Only Channels", "در این درس «Receive-Only Channels» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Receive-Only Channels: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Receive-Only Channels» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Receive-Only Channels\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    ch := make(chan string, 1)\n    ch <- \"go\"\n    close(ch)\n    for v := range ch {\n        fmt.Println(v)\n    }\n}",
        "go",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(510, "Range over Channels", "در این درس «Range over Channels» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Range over Channels: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Range over Channels» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Range over Channels\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    ch := make(chan string, 1)\n    ch <- \"go\"\n    close(ch)\n    for v := range ch {\n        fmt.Println(v)\n    }\n}",
        "go",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(511, "Select Statement", "در این درس «Select Statement» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Select Statement: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Select Statement» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Select Statement\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := make(chan int, 1)\n    b := make(chan int, 1)\n    a <- 1\n    select {\n    case v := <-a:\n        fmt.Println(\"a\", v)\n    case v := <-b:\n        fmt.Println(\"b\", v)\n    default:\n        fmt.Println(\"none\")\n    }\n}",
        "a 1",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(512, "Select with Multiple Channels", "در این درس «Select with Multiple Channels» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Select with Multiple Channels: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Select with Multiple Channels» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Select with Multiple Channels\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := make(chan int, 1)\n    b := make(chan int, 1)\n    a <- 1\n    select {\n    case v := <-a:\n        fmt.Println(\"a\", v)\n    case v := <-b:\n        fmt.Println(\"b\", v)\n    default:\n        fmt.Println(\"none\")\n    }\n}",
        "a 1",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(513, "Default Select Case", "در این درس «Default Select Case» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Default Select Case: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Default Select Case» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Default Select Case\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := make(chan int, 1)\n    b := make(chan int, 1)\n    a <- 1\n    select {\n    case v := <-a:\n        fmt.Println(\"a\", v)\n    case v := <-b:\n        fmt.Println(\"b\", v)\n    default:\n        fmt.Println(\"none\")\n    }\n}",
        "a 1",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(514, "Channel Synchronization", "در این درس «Channel Synchronization» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Channel Synchronization: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Channel Synchronization» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Channel Synchronization\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc main() {\n    var wg sync.WaitGroup\n    wg.Add(1)\n    go func() {\n        defer wg.Done()\n        fmt.Println(\"worker\")\n    }()\n    wg.Wait()\n}",
        "worker",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(515, "Wait Groups", "در این درس «Wait Groups» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Wait Groups: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Wait Groups» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Wait Groups\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc main() {\n    var wg sync.WaitGroup\n    total := 0\n    var mu sync.Mutex\n    for i := 1; i <= 3; i++ {\n        wg.Add(1)\n        go func(n int) {\n            defer wg.Done()\n            mu.Lock()\n            total += n\n            mu.Unlock()\n        }(i)\n    }\n    wg.Wait()\n    fmt.Println(total)\n}",
        "6",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(516, "sync.WaitGroup", "در این درس «sync.WaitGroup» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["sync.WaitGroup: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «sync.WaitGroup» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// sync.WaitGroup\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc main() {\n    var wg sync.WaitGroup\n    total := 0\n    var mu sync.Mutex\n    for i := 1; i <= 3; i++ {\n        wg.Add(1)\n        go func(n int) {\n            defer wg.Done()\n            mu.Lock()\n            total += n\n            mu.Unlock()\n        }(i)\n    }\n    wg.Wait()\n    fmt.Println(total)\n}",
        "6",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(517, "Mutexes", "در این درس «Mutexes» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Mutexes: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Mutexes» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Mutexes\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n    \"sync/atomic\"\n)\n\nfunc main() {\n    var count atomic.Int64\n    var once sync.Once\n    once.Do(func() { count.Add(1) })\n    once.Do(func() { count.Add(1) })\n    fmt.Println(count.Load())\n}",
        "1",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(518, "sync.Mutex", "در این درس «sync.Mutex» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["sync.Mutex: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «sync.Mutex» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// sync.Mutex\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n    \"sync/atomic\"\n)\n\nfunc main() {\n    var count atomic.Int64\n    var once sync.Once\n    once.Do(func() { count.Add(1) })\n    once.Do(func() { count.Add(1) })\n    fmt.Println(count.Load())\n}",
        "1",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(519, "sync.RWMutex", "در این درس «sync.RWMutex» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["sync.RWMutex: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «sync.RWMutex» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// sync.RWMutex\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n    \"sync/atomic\"\n)\n\nfunc main() {\n    var count atomic.Int64\n    var once sync.Once\n    once.Do(func() { count.Add(1) })\n    once.Do(func() { count.Add(1) })\n    fmt.Println(count.Load())\n}",
        "1",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(520, "Read Locks", "در این درس «Read Locks» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Read Locks: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Read Locks» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Read Locks\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n    \"sync/atomic\"\n)\n\nfunc main() {\n    var count atomic.Int64\n    var once sync.Once\n    once.Do(func() { count.Add(1) })\n    once.Do(func() { count.Add(1) })\n    fmt.Println(count.Load())\n}",
        "1",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(521, "Write Locks", "در این درس «Write Locks» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Write Locks: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Write Locks» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Write Locks\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n    \"sync/atomic\"\n)\n\nfunc main() {\n    var count atomic.Int64\n    var once sync.Once\n    once.Do(func() { count.Add(1) })\n    once.Do(func() { count.Add(1) })\n    fmt.Println(count.Load())\n}",
        "1",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(522, "Once", "در این درس «Once» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Once: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Once» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Once\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n    \"sync/atomic\"\n)\n\nfunc main() {\n    var count atomic.Int64\n    var once sync.Once\n    once.Do(func() { count.Add(1) })\n    once.Do(func() { count.Add(1) })\n    fmt.Println(count.Load())\n}",
        "1",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(523, "sync.Once", "در این درس «sync.Once» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["sync.Once: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «sync.Once» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// sync.Once\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n    \"sync/atomic\"\n)\n\nfunc main() {\n    var count atomic.Int64\n    var once sync.Once\n    once.Do(func() { count.Add(1) })\n    once.Do(func() { count.Add(1) })\n    fmt.Println(count.Load())\n}",
        "1",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(524, "Condition Variables", "در این درس «Condition Variables» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Condition Variables: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Condition Variables» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Condition Variables\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n    \"sync/atomic\"\n)\n\nfunc main() {\n    var count atomic.Int64\n    var once sync.Once\n    once.Do(func() { count.Add(1) })\n    once.Do(func() { count.Add(1) })\n    fmt.Println(count.Load())\n}",
        "1",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(525, "sync.Cond", "در این درس «sync.Cond» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["sync.Cond: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «sync.Cond» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// sync.Cond\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n    \"sync/atomic\"\n)\n\nfunc main() {\n    var count atomic.Int64\n    var once sync.Once\n    once.Do(func() { count.Add(1) })\n    once.Do(func() { count.Add(1) })\n    fmt.Println(count.Load())\n}",
        "1",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(526, "Atomic Operations", "در این درس «Atomic Operations» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Atomic Operations: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Atomic Operations» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Atomic Operations\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n    \"sync/atomic\"\n)\n\nfunc main() {\n    var count atomic.Int64\n    var once sync.Once\n    once.Do(func() { count.Add(1) })\n    once.Do(func() { count.Add(1) })\n    fmt.Println(count.Load())\n}",
        "1",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(527, "sync/atomic", "در این درس «sync/atomic» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["sync/atomic: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «sync/atomic» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// sync/atomic\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n    \"sync/atomic\"\n)\n\nfunc main() {\n    var count atomic.Int64\n    var once sync.Once\n    once.Do(func() { count.Add(1) })\n    once.Do(func() { count.Add(1) })\n    fmt.Println(count.Load())\n}",
        "1",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(528, "Context Package", "در این درس «Context Package» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Context Package: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Context Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Context Package\npackage main\n\nimport (\n    \"context\"\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    ctx, cancel := context.WithTimeout(context.Background(), time.Second)\n    defer cancel()\n    select {\n    case <-ctx.Done():\n        fmt.Println(\"done\")\n    case <-time.After(2 * time.Second):\n        fmt.Println(\"timeout\")\n    }\n}",
        "done",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(529, "context.Context", "در این درس «context.Context» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["context.Context: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «context.Context» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// context.Context\npackage main\n\nimport (\n    \"context\"\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    ctx, cancel := context.WithTimeout(context.Background(), time.Second)\n    defer cancel()\n    select {\n    case <-ctx.Done():\n        fmt.Println(\"done\")\n    case <-time.After(2 * time.Second):\n        fmt.Println(\"timeout\")\n    }\n}",
        "done",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(530, "Context Cancellation", "در این درس «Context Cancellation» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Context Cancellation: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Context Cancellation» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Context Cancellation\npackage main\n\nimport (\n    \"context\"\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    ctx, cancel := context.WithTimeout(context.Background(), time.Second)\n    defer cancel()\n    select {\n    case <-ctx.Done():\n        fmt.Println(\"done\")\n    case <-time.After(2 * time.Second):\n        fmt.Println(\"timeout\")\n    }\n}",
        "done",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(531, "Context Deadlines", "در این درس «Context Deadlines» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Context Deadlines: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Context Deadlines» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Context Deadlines\npackage main\n\nimport (\n    \"context\"\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    ctx, cancel := context.WithTimeout(context.Background(), time.Second)\n    defer cancel()\n    select {\n    case <-ctx.Done():\n        fmt.Println(\"done\")\n    case <-time.After(2 * time.Second):\n        fmt.Println(\"timeout\")\n    }\n}",
        "done",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(532, "Context Timeouts", "در این درس «Context Timeouts» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Context Timeouts: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Context Timeouts» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Context Timeouts\npackage main\n\nimport (\n    \"context\"\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    ctx, cancel := context.WithTimeout(context.Background(), time.Second)\n    defer cancel()\n    select {\n    case <-ctx.Done():\n        fmt.Println(\"done\")\n    case <-time.After(2 * time.Second):\n        fmt.Println(\"timeout\")\n    }\n}",
        "done",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(533, "Context Values", "در این درس «Context Values» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Context Values: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Context Values» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Context Values\npackage main\n\nimport (\n    \"context\"\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    ctx, cancel := context.WithTimeout(context.Background(), time.Second)\n    defer cancel()\n    select {\n    case <-ctx.Done():\n        fmt.Println(\"done\")\n    case <-time.After(2 * time.Second):\n        fmt.Println(\"timeout\")\n    }\n}",
        "done",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(534, "Pipeline Patterns", "در این درس «Pipeline Patterns» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Pipeline Patterns: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Pipeline Patterns» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Pipeline Patterns\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc worker(id int, jobs <-chan int, out chan<- int, wg *sync.WaitGroup) {\n    defer wg.Done()\n    for j := range jobs {\n        out <- j * 2\n    }\n}\n\nfunc main() {\n    jobs := make(chan int, 3)\n    out := make(chan int, 3)\n    var wg sync.WaitGroup\n    for i := 1; i <= 2; i++ {\n        wg.Add(1)\n        go worker(i, jobs, out, &wg)\n    }\n    for j := 1; j <= 3; j++ {\n        jobs <- j\n    }\n    close(jobs)\n    wg.Wait()\n    close(out)\n    sum := 0\n    for v := range out {\n        sum += v\n    }\n    fmt.Println(sum)\n}",
        "12",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(535, "Fan-In Pattern", "در این درس «Fan-In Pattern» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Fan-In Pattern: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Fan-In Pattern» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Fan-In Pattern\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc worker(id int, jobs <-chan int, out chan<- int, wg *sync.WaitGroup) {\n    defer wg.Done()\n    for j := range jobs {\n        out <- j * 2\n    }\n}\n\nfunc main() {\n    jobs := make(chan int, 3)\n    out := make(chan int, 3)\n    var wg sync.WaitGroup\n    for i := 1; i <= 2; i++ {\n        wg.Add(1)\n        go worker(i, jobs, out, &wg)\n    }\n    for j := 1; j <= 3; j++ {\n        jobs <- j\n    }\n    close(jobs)\n    wg.Wait()\n    close(out)\n    sum := 0\n    for v := range out {\n        sum += v\n    }\n    fmt.Println(sum)\n}",
        "12",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(536, "Fan-Out Pattern", "در این درس «Fan-Out Pattern» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Fan-Out Pattern: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Fan-Out Pattern» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Fan-Out Pattern\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc worker(id int, jobs <-chan int, out chan<- int, wg *sync.WaitGroup) {\n    defer wg.Done()\n    for j := range jobs {\n        out <- j * 2\n    }\n}\n\nfunc main() {\n    jobs := make(chan int, 3)\n    out := make(chan int, 3)\n    var wg sync.WaitGroup\n    for i := 1; i <= 2; i++ {\n        wg.Add(1)\n        go worker(i, jobs, out, &wg)\n    }\n    for j := 1; j <= 3; j++ {\n        jobs <- j\n    }\n    close(jobs)\n    wg.Wait()\n    close(out)\n    sum := 0\n    for v := range out {\n        sum += v\n    }\n    fmt.Println(sum)\n}",
        "12",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(537, "Worker Pools", "در این درس «Worker Pools» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Worker Pools: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Worker Pools» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Worker Pools\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc worker(id int, jobs <-chan int, out chan<- int, wg *sync.WaitGroup) {\n    defer wg.Done()\n    for j := range jobs {\n        out <- j * 2\n    }\n}\n\nfunc main() {\n    jobs := make(chan int, 3)\n    out := make(chan int, 3)\n    var wg sync.WaitGroup\n    for i := 1; i <= 2; i++ {\n        wg.Add(1)\n        go worker(i, jobs, out, &wg)\n    }\n    for j := 1; j <= 3; j++ {\n        jobs <- j\n    }\n    close(jobs)\n    wg.Wait()\n    close(out)\n    sum := 0\n    for v := range out {\n        sum += v\n    }\n    fmt.Println(sum)\n}",
        "12",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(538, "Rate Limiting", "در این درس «Rate Limiting» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Rate Limiting: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Rate Limiting» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Rate Limiting\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc worker(id int, jobs <-chan int, out chan<- int, wg *sync.WaitGroup) {\n    defer wg.Done()\n    for j := range jobs {\n        out <- j * 2\n    }\n}\n\nfunc main() {\n    jobs := make(chan int, 3)\n    out := make(chan int, 3)\n    var wg sync.WaitGroup\n    for i := 1; i <= 2; i++ {\n        wg.Add(1)\n        go worker(i, jobs, out, &wg)\n    }\n    for j := 1; j <= 3; j++ {\n        jobs <- j\n    }\n    close(jobs)\n    wg.Wait()\n    close(out)\n    sum := 0\n    for v := range out {\n        sum += v\n    }\n    fmt.Println(sum)\n}",
        "12",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(539, "Semaphore Patterns", "در این درس «Semaphore Patterns» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Semaphore Patterns: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Semaphore Patterns» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Semaphore Patterns\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc worker(id int, jobs <-chan int, out chan<- int, wg *sync.WaitGroup) {\n    defer wg.Done()\n    for j := range jobs {\n        out <- j * 2\n    }\n}\n\nfunc main() {\n    jobs := make(chan int, 3)\n    out := make(chan int, 3)\n    var wg sync.WaitGroup\n    for i := 1; i <= 2; i++ {\n        wg.Add(1)\n        go worker(i, jobs, out, &wg)\n    }\n    for j := 1; j <= 3; j++ {\n        jobs <- j\n    }\n    close(jobs)\n    wg.Wait()\n    close(out)\n    sum := 0\n    for v := range out {\n        sum += v\n    }\n    fmt.Println(sum)\n}",
        "12",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(540, "Race Conditions", "در این درس «Race Conditions» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Race Conditions: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Race Conditions» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Race Conditions\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n    \"sync/atomic\"\n)\n\nfunc main() {\n    var count atomic.Int64\n    var once sync.Once\n    once.Do(func() { count.Add(1) })\n    once.Do(func() { count.Add(1) })\n    fmt.Println(count.Load())\n}",
        "1",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(541, "Data Races", "در این درس «Data Races» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Data Races: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Data Races» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Data Races\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n    \"sync/atomic\"\n)\n\nfunc main() {\n    var count atomic.Int64\n    var once sync.Once\n    once.Do(func() { count.Add(1) })\n    once.Do(func() { count.Add(1) })\n    fmt.Println(count.Load())\n}",
        "1",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(542, "Deadlocks", "در این درس «Deadlocks» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Deadlocks: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Deadlocks» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Deadlocks\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc worker(id int, jobs <-chan int, out chan<- int, wg *sync.WaitGroup) {\n    defer wg.Done()\n    for j := range jobs {\n        out <- j * 2\n    }\n}\n\nfunc main() {\n    jobs := make(chan int, 3)\n    out := make(chan int, 3)\n    var wg sync.WaitGroup\n    for i := 1; i <= 2; i++ {\n        wg.Add(1)\n        go worker(i, jobs, out, &wg)\n    }\n    for j := 1; j <= 3; j++ {\n        jobs <- j\n    }\n    close(jobs)\n    wg.Wait()\n    close(out)\n    sum := 0\n    for v := range out {\n        sum += v\n    }\n    fmt.Println(sum)\n}",
        "12",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(543, "Goroutine Leaks", "در این درس «Goroutine Leaks» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Goroutine Leaks: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Goroutine Leaks» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Goroutine Leaks\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc worker(id int, jobs <-chan int, out chan<- int, wg *sync.WaitGroup) {\n    defer wg.Done()\n    for j := range jobs {\n        out <- j * 2\n    }\n}\n\nfunc main() {\n    jobs := make(chan int, 3)\n    out := make(chan int, 3)\n    var wg sync.WaitGroup\n    for i := 1; i <= 2; i++ {\n        wg.Add(1)\n        go worker(i, jobs, out, &wg)\n    }\n    for j := 1; j <= 3; j++ {\n        jobs <- j\n    }\n    close(jobs)\n    wg.Wait()\n    close(out)\n    sum := 0\n    for v := range out {\n        sum += v\n    }\n    fmt.Println(sum)\n}",
        "12",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

    add(544, "Concurrency Best Practices", "در این درس «Concurrency Best Practices» را در Go بررسی می‌کنیم. این بخش goroutine، channel، select، sync، context، الگوهای pipeline و همگام‌سازی را پوشش می‌دهد.",
        ["Concurrency Best Practices: goroutine سبک است اما پایان آن باید مدیریت شود؛ channel و sync ابزارهای هماهنگی‌اند.","مثال «Concurrency Best Practices» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای لغو و مهلت از context و برای جلوگیری از data race از Mutex/atomic/race detector استفاده کنید."],
        "// Concurrency Best Practices\npackage main\n\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc worker(id int, jobs <-chan int, out chan<- int, wg *sync.WaitGroup) {\n    defer wg.Done()\n    for j := range jobs {\n        out <- j * 2\n    }\n}\n\nfunc main() {\n    jobs := make(chan int, 3)\n    out := make(chan int, 3)\n    var wg sync.WaitGroup\n    for i := 1; i <= 2; i++ {\n        wg.Add(1)\n        go worker(i, jobs, out, &wg)\n    }\n    for j := 1; j <= 3; j++ {\n        jobs <- j\n    }\n    close(jobs)\n    wg.Wait()\n    close(out)\n    sum := 0\n    for v := range out {\n        sum += v\n    }\n    fmt.Println(sum)\n}",
        "12",
        "همیشه مشخص کنید چه کسی channel را می‌بندد و از ارسال روی channel بسته یا خواندن بدون پایان جلوگیری کنید.");

})();
