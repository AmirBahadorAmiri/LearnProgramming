(function () {
    const add = goGroup("Go Advanced Topics");

    add(820, "Go Reflection", "در این درس «Go Reflection» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Go Reflection: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Go Reflection» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Go Reflection\npackage main\n\nimport (\n    \"fmt\"\n    \"reflect\"\n)\n\ntype User struct { Name string }\n\nfunc main() {\n    t := reflect.TypeOf(User{})\n    v := reflect.ValueOf(User{Name: \"Ali\"})\n    fmt.Println(t.Name(), t.Kind(), v.Field(0).String())\n}",
        "User struct Ali",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(821, "reflect Package", "در این درس «reflect Package» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["reflect Package: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «reflect Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// reflect Package\npackage main\n\nimport (\n    \"fmt\"\n    \"reflect\"\n)\n\ntype User struct { Name string }\n\nfunc main() {\n    t := reflect.TypeOf(User{})\n    v := reflect.ValueOf(User{Name: \"Ali\"})\n    fmt.Println(t.Name(), t.Kind(), v.Field(0).String())\n}",
        "User struct Ali",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(822, "Reflect Types", "در این درس «Reflect Types» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Reflect Types: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Reflect Types» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Reflect Types\npackage main\n\nimport (\n    \"fmt\"\n    \"reflect\"\n)\n\ntype User struct { Name string }\n\nfunc main() {\n    t := reflect.TypeOf(User{})\n    v := reflect.ValueOf(User{Name: \"Ali\"})\n    fmt.Println(t.Name(), t.Kind(), v.Field(0).String())\n}",
        "User struct Ali",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(823, "Reflect Values", "در این درس «Reflect Values» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Reflect Values: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Reflect Values» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Reflect Values\npackage main\n\nimport (\n    \"fmt\"\n    \"reflect\"\n)\n\ntype User struct { Name string }\n\nfunc main() {\n    t := reflect.TypeOf(User{})\n    v := reflect.ValueOf(User{Name: \"Ali\"})\n    fmt.Println(t.Name(), t.Kind(), v.Field(0).String())\n}",
        "User struct Ali",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(824, "Reflect Kinds", "در این درس «Reflect Kinds» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Reflect Kinds: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Reflect Kinds» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Reflect Kinds\npackage main\n\nimport (\n    \"fmt\"\n    \"reflect\"\n)\n\ntype User struct { Name string }\n\nfunc main() {\n    t := reflect.TypeOf(User{})\n    v := reflect.ValueOf(User{Name: \"Ali\"})\n    fmt.Println(t.Name(), t.Kind(), v.Field(0).String())\n}",
        "User struct Ali",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(825, "Reflect Methods", "در این درس «Reflect Methods» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Reflect Methods: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Reflect Methods» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Reflect Methods\npackage main\n\nimport (\n    \"fmt\"\n    \"reflect\"\n)\n\ntype User struct { Name string }\n\nfunc main() {\n    t := reflect.TypeOf(User{})\n    v := reflect.ValueOf(User{Name: \"Ali\"})\n    fmt.Println(t.Name(), t.Kind(), v.Field(0).String())\n}",
        "User struct Ali",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(826, "Reflect Struct Tags", "در این درس «Reflect Struct Tags» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Reflect Struct Tags: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Reflect Struct Tags» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Reflect Struct Tags\npackage main\n\nimport (\n    \"fmt\"\n    \"reflect\"\n)\n\ntype User struct { Name string }\n\nfunc main() {\n    t := reflect.TypeOf(User{})\n    v := reflect.ValueOf(User{Name: \"Ali\"})\n    fmt.Println(t.Name(), t.Kind(), v.Field(0).String())\n}",
        "User struct Ali",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(827, "Dynamic Values", "در این درس «Dynamic Values» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Dynamic Values: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Dynamic Values» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Dynamic Values\npackage main\n\nimport (\n    \"fmt\"\n    \"reflect\"\n)\n\ntype User struct { Name string }\n\nfunc main() {\n    t := reflect.TypeOf(User{})\n    v := reflect.ValueOf(User{Name: \"Ali\"})\n    fmt.Println(t.Name(), t.Kind(), v.Field(0).String())\n}",
        "User struct Ali",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(828, "Reflection Best Practices", "در این درس «Reflection Best Practices» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Reflection Best Practices: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Reflection Best Practices» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Reflection Best Practices\npackage main\n\nimport (\n    \"fmt\"\n    \"reflect\"\n)\n\ntype User struct { Name string }\n\nfunc main() {\n    t := reflect.TypeOf(User{})\n    v := reflect.ValueOf(User{Name: \"Ali\"})\n    fmt.Println(t.Name(), t.Kind(), v.Field(0).String())\n}",
        "User struct Ali",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(829, "Unsafe Package", "در این درس «Unsafe Package» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Unsafe Package: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Unsafe Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Unsafe Package\npackage main\n\nimport (\n    \"fmt\"\n    \"unsafe\"\n)\n\ntype Pair struct {\n    A int32\n    B int64\n}\n\nfunc main() {\n    fmt.Println(unsafe.Sizeof(Pair{}), unsafe.Offsetof(Pair{}.B))\n}",
        "16 8",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(830, "unsafe.Pointer", "در این درس «unsafe.Pointer» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["unsafe.Pointer: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «unsafe.Pointer» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// unsafe.Pointer\npackage main\n\nimport (\n    \"fmt\"\n    \"unsafe\"\n)\n\ntype Pair struct {\n    A int32\n    B int64\n}\n\nfunc main() {\n    fmt.Println(unsafe.Sizeof(Pair{}), unsafe.Offsetof(Pair{}.B))\n}",
        "16 8",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(831, "Memory Alignment", "در این درس «Memory Alignment» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Memory Alignment: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Memory Alignment» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Memory Alignment\npackage main\n\nimport (\n    \"fmt\"\n    \"unsafe\"\n)\n\ntype Pair struct {\n    A int32\n    B int64\n}\n\nfunc main() {\n    fmt.Println(unsafe.Sizeof(Pair{}), unsafe.Offsetof(Pair{}.B))\n}",
        "16 8",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(832, "Sizeof", "در این درس «Sizeof» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Sizeof: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Sizeof» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Sizeof\npackage main\n\nimport (\n    \"fmt\"\n    \"unsafe\"\n)\n\ntype Pair struct {\n    A int32\n    B int64\n}\n\nfunc main() {\n    fmt.Println(unsafe.Sizeof(Pair{}), unsafe.Offsetof(Pair{}.B))\n}",
        "16 8",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(833, "Alignof", "در این درس «Alignof» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Alignof: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Alignof» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Alignof\npackage main\n\nimport (\n    \"fmt\"\n    \"unsafe\"\n)\n\ntype Pair struct {\n    A int32\n    B int64\n}\n\nfunc main() {\n    fmt.Println(unsafe.Sizeof(Pair{}), unsafe.Offsetof(Pair{}.B))\n}",
        "16 8",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(834, "Offsetof", "در این درس «Offsetof» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Offsetof: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Offsetof» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Offsetof\npackage main\n\nimport (\n    \"fmt\"\n    \"unsafe\"\n)\n\ntype Pair struct {\n    A int32\n    B int64\n}\n\nfunc main() {\n    fmt.Println(unsafe.Sizeof(Pair{}), unsafe.Offsetof(Pair{}.B))\n}",
        "16 8",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(835, "Go Assembly", "در این درس «Go Assembly» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Go Assembly: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Go Assembly» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Go Assembly\npackage main\n\nimport \"fmt\"\n\n// #include <stdio.h>\n// static void hello() { printf(\"hello from C\\n\"); }\n// import \"C\"\n// func main() { C.hello() }\nfunc main() {\n    fmt.Println(\"cgo bridges Go and C\")\n}",
        "cgo bridges Go and C",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(836, "Go ABI", "در این درس «Go ABI» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Go ABI: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Go ABI» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Go ABI\npackage main\n\nimport \"fmt\"\n\n// #include <stdio.h>\n// static void hello() { printf(\"hello from C\\n\"); }\n// import \"C\"\n// func main() { C.hello() }\nfunc main() {\n    fmt.Println(\"cgo bridges Go and C\")\n}",
        "cgo bridges Go and C",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(837, "cgo", "در این درس «cgo» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["cgo: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «cgo» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// cgo\npackage main\n\nimport \"fmt\"\n\n// #include <stdio.h>\n// static void hello() { printf(\"hello from C\\n\"); }\n// import \"C\"\n// func main() { C.hello() }\nfunc main() {\n    fmt.Println(\"cgo bridges Go and C\")\n}",
        "cgo bridges Go and C",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(838, "C Interoperability", "در این درس «C Interoperability» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["C Interoperability: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «C Interoperability» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// C Interoperability\npackage main\n\nimport \"fmt\"\n\n// #include <stdio.h>\n// static void hello() { printf(\"hello from C\\n\"); }\n// import \"C\"\n// func main() { C.hello() }\nfunc main() {\n    fmt.Println(\"cgo bridges Go and C\")\n}",
        "cgo bridges Go and C",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(839, "Calling C from Go", "در این درس «Calling C from Go» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Calling C from Go: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Calling C from Go» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Calling C from Go\npackage main\n\nimport \"fmt\"\n\n// #include <stdio.h>\n// static void hello() { printf(\"hello from C\\n\"); }\n// import \"C\"\n// func main() { C.hello() }\nfunc main() {\n    fmt.Println(\"cgo bridges Go and C\")\n}",
        "cgo bridges Go and C",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(840, "Calling Go from C", "در این درس «Calling Go from C» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Calling Go from C: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Calling Go from C» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Calling Go from C\npackage main\n\nimport \"fmt\"\n\n// #include <stdio.h>\n// static void hello() { printf(\"hello from C\\n\"); }\n// import \"C\"\n// func main() { C.hello() }\nfunc main() {\n    fmt.Println(\"cgo bridges Go and C\")\n}",
        "cgo bridges Go and C",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(841, "C Data Types", "در این درس «C Data Types» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["C Data Types: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «C Data Types» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// C Data Types\npackage main\n\nimport \"fmt\"\n\n// #include <stdio.h>\n// static void hello() { printf(\"hello from C\\n\"); }\n// import \"C\"\n// func main() { C.hello() }\nfunc main() {\n    fmt.Println(\"cgo bridges Go and C\")\n}",
        "cgo bridges Go and C",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(842, "C Memory Management", "در این درس «C Memory Management» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["C Memory Management: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «C Memory Management» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// C Memory Management\npackage main\n\nimport \"fmt\"\n\n// #include <stdio.h>\n// static void hello() { printf(\"hello from C\\n\"); }\n// import \"C\"\n// func main() { C.hello() }\nfunc main() {\n    fmt.Println(\"cgo bridges Go and C\")\n}",
        "cgo bridges Go and C",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(843, "Shared Libraries", "در این درس «Shared Libraries» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Shared Libraries: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Shared Libraries» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Shared Libraries\npackage main\n\nimport \"fmt\"\n\n// #include <stdio.h>\n// static void hello() { printf(\"hello from C\\n\"); }\n// import \"C\"\n// func main() { C.hello() }\nfunc main() {\n    fmt.Println(\"cgo bridges Go and C\")\n}",
        "cgo bridges Go and C",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(844, "Plugin Package", "در این درس «Plugin Package» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Plugin Package: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Plugin Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Plugin Package\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"plugins are supported on linux with -buildmode=plugin\")\n}",
        "plugins are supported on linux with -buildmode=plugin",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(845, "Go Plugins", "در این درس «Go Plugins» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Go Plugins: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Go Plugins» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Go Plugins\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"plugins are supported on linux with -buildmode=plugin\")\n}",
        "plugins are supported on linux with -buildmode=plugin",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(846, "Runtime Package", "در این درس «Runtime Package» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Runtime Package: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Runtime Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Runtime Package\npackage main\n\nimport (\n    \"fmt\"\n    \"runtime\"\n)\n\nfunc main() {\n    fmt.Println(runtime.NumCPU() > 0, runtime.GOMAXPROCS(0) > 0)\n}",
        "true true",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(847, "Runtime Scheduler", "در این درس «Runtime Scheduler» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Runtime Scheduler: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Runtime Scheduler» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Runtime Scheduler\npackage main\n\nimport (\n    \"fmt\"\n    \"runtime\"\n)\n\nfunc main() {\n    fmt.Println(runtime.NumCPU() > 0, runtime.GOMAXPROCS(0) > 0)\n}",
        "true true",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(848, "Garbage Collector Internals", "در این درس «Garbage Collector Internals» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Garbage Collector Internals: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Garbage Collector Internals» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Garbage Collector Internals\npackage main\n\nimport (\n    \"fmt\"\n    \"runtime\"\n)\n\nfunc main() {\n    fmt.Println(runtime.NumCPU() > 0, runtime.GOMAXPROCS(0) > 0)\n}",
        "true true",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(849, "Go Memory Model", "در این درس «Go Memory Model» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Go Memory Model: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Go Memory Model» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Go Memory Model\npackage main\n\nimport (\n    \"fmt\"\n    \"runtime\"\n)\n\nfunc main() {\n    fmt.Println(runtime.NumCPU() > 0, runtime.GOMAXPROCS(0) > 0)\n}",
        "true true",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(850, "Happens-Before Relation", "در این درس «Happens-Before Relation» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Happens-Before Relation: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Happens-Before Relation» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Happens-Before Relation\npackage main\n\nimport (\n    \"fmt\"\n    \"runtime\"\n)\n\nfunc main() {\n    fmt.Println(runtime.NumCPU() > 0, runtime.GOMAXPROCS(0) > 0)\n}",
        "true true",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(851, "Atomic Memory Operations", "در این درس «Atomic Memory Operations» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Atomic Memory Operations: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Atomic Memory Operations» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Atomic Memory Operations\npackage main\n\nimport (\n    \"fmt\"\n    \"runtime\"\n)\n\nfunc main() {\n    fmt.Println(runtime.NumCPU() > 0, runtime.GOMAXPROCS(0) > 0)\n}",
        "true true",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

    add(852, "Go Language Specification", "در این درس «Go Language Specification» را در Go بررسی می‌کنیم. این بخش reflection، unsafe، cgo، اسمبلی، plugin، scheduler، GC internals، memory model و atomics را پوشش می‌دهد.",
        ["Go Language Specification: reflect برای کار با نوع و مقدار در زمان اجرا است و unsafe/cgo قدرت کم‌سطح با مسئولیت ایمنی بیشتر می‌دهد.","مثال «Go Language Specification» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مدل حافظهٔ Go و happens-before مبنای همگام‌سازی صحیح بین goroutineهاست."],
        "// Go Language Specification\npackage main\n\nimport (\n    \"fmt\"\n    \"runtime\"\n)\n\nfunc main() {\n    fmt.Println(runtime.NumCPU() > 0, runtime.GOMAXPROCS(0) > 0)\n}",
        "true true",
        "reflection و unsafe را فقط در کتابخانه‌های عمومی یا موارد عملکردی بسیار خاص به کار ببرید.");

})();
