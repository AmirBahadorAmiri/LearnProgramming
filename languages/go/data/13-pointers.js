(function () {
    const add = goGroup("Go Pointers");

    add(324, "Go Pointers", "در این درس «Go Pointers» را در Go بررسی می‌کنیم. این بخش اشاره‌گرها، عملگرهای & و *، اشاره‌گر nil، اشاره‌گر به struct و slice و مدیریت حافظه را توضیح می‌دهد.",
        ["Go Pointers: اشاره‌گر آدرس یک مقدار را نگه می‌دارد و برای تغییر مقدار در تابع یا جلوگیری از کپی ساختار بزرگ مفید است.","مثال «Go Pointers» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","Go اشاره‌گر حساب ندارد و garbage collector حافظهٔ heap را مدیریت می‌کند."],
        "// Go Pointers\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    x := 10\n    p := &x\n    *p = 20\n    q := &x\n    fmt.Println(x, p == q)\n}",
        "20 true",
        "قبل از dereference کردن اشاره‌گر، nil بودن آن را بررسی کنید.");

    add(325, "Pointer Declaration", "در این درس «Pointer Declaration» را در Go بررسی می‌کنیم. این بخش اشاره‌گرها، عملگرهای & و *، اشاره‌گر nil، اشاره‌گر به struct و slice و مدیریت حافظه را توضیح می‌دهد.",
        ["Pointer Declaration: اشاره‌گر آدرس یک مقدار را نگه می‌دارد و برای تغییر مقدار در تابع یا جلوگیری از کپی ساختار بزرگ مفید است.","مثال «Pointer Declaration» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","Go اشاره‌گر حساب ندارد و garbage collector حافظهٔ heap را مدیریت می‌کند."],
        "// Pointer Declaration\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    x := 10\n    p := &x\n    *p = 20\n    q := &x\n    fmt.Println(x, p == q)\n}",
        "20 true",
        "قبل از dereference کردن اشاره‌گر، nil بودن آن را بررسی کنید.");

    add(326, "Pointer Types", "در این درس «Pointer Types» را در Go بررسی می‌کنیم. این بخش اشاره‌گرها، عملگرهای & و *، اشاره‌گر nil، اشاره‌گر به struct و slice و مدیریت حافظه را توضیح می‌دهد.",
        ["Pointer Types: اشاره‌گر آدرس یک مقدار را نگه می‌دارد و برای تغییر مقدار در تابع یا جلوگیری از کپی ساختار بزرگ مفید است.","مثال «Pointer Types» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","Go اشاره‌گر حساب ندارد و garbage collector حافظهٔ heap را مدیریت می‌کند."],
        "// Pointer Types\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    x := 10\n    p := &x\n    *p = 20\n    q := &x\n    fmt.Println(x, p == q)\n}",
        "20 true",
        "قبل از dereference کردن اشاره‌گر، nil بودن آن را بررسی کنید.");

    add(327, "Address Operator", "در این درس «Address Operator» را در Go بررسی می‌کنیم. این بخش اشاره‌گرها، عملگرهای & و *، اشاره‌گر nil، اشاره‌گر به struct و slice و مدیریت حافظه را توضیح می‌دهد.",
        ["Address Operator: اشاره‌گر آدرس یک مقدار را نگه می‌دارد و برای تغییر مقدار در تابع یا جلوگیری از کپی ساختار بزرگ مفید است.","مثال «Address Operator» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","Go اشاره‌گر حساب ندارد و garbage collector حافظهٔ heap را مدیریت می‌کند."],
        "// Address Operator\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    x := 10\n    p := &x\n    *p = 20\n    q := &x\n    fmt.Println(x, p == q)\n}",
        "20 true",
        "قبل از dereference کردن اشاره‌گر، nil بودن آن را بررسی کنید.");

    add(328, "Dereferencing Pointers", "در این درس «Dereferencing Pointers» را در Go بررسی می‌کنیم. این بخش اشاره‌گرها، عملگرهای & و *، اشاره‌گر nil، اشاره‌گر به struct و slice و مدیریت حافظه را توضیح می‌دهد.",
        ["Dereferencing Pointers: اشاره‌گر آدرس یک مقدار را نگه می‌دارد و برای تغییر مقدار در تابع یا جلوگیری از کپی ساختار بزرگ مفید است.","مثال «Dereferencing Pointers» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","Go اشاره‌گر حساب ندارد و garbage collector حافظهٔ heap را مدیریت می‌کند."],
        "// Dereferencing Pointers\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    x := 10\n    p := &x\n    *p = 20\n    q := &x\n    fmt.Println(x, p == q)\n}",
        "20 true",
        "قبل از dereference کردن اشاره‌گر، nil بودن آن را بررسی کنید.");

    add(329, "Nil Pointers", "در این درس «Nil Pointers» را در Go بررسی می‌کنیم. این بخش اشاره‌گرها، عملگرهای & و *، اشاره‌گر nil، اشاره‌گر به struct و slice و مدیریت حافظه را توضیح می‌دهد.",
        ["Nil Pointers: اشاره‌گر آدرس یک مقدار را نگه می‌دارد و برای تغییر مقدار در تابع یا جلوگیری از کپی ساختار بزرگ مفید است.","مثال «Nil Pointers» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","Go اشاره‌گر حساب ندارد و garbage collector حافظهٔ heap را مدیریت می‌کند."],
        "// Nil Pointers\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    x := 10\n    p := &x\n    *p = 20\n    q := &x\n    fmt.Println(x, p == q)\n}",
        "20 true",
        "قبل از dereference کردن اشاره‌گر، nil بودن آن را بررسی کنید.");

    add(330, "Pointer Initialization", "در این درس «Pointer Initialization» را در Go بررسی می‌کنیم. این بخش اشاره‌گرها، عملگرهای & و *، اشاره‌گر nil، اشاره‌گر به struct و slice و مدیریت حافظه را توضیح می‌دهد.",
        ["Pointer Initialization: اشاره‌گر آدرس یک مقدار را نگه می‌دارد و برای تغییر مقدار در تابع یا جلوگیری از کپی ساختار بزرگ مفید است.","مثال «Pointer Initialization» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","Go اشاره‌گر حساب ندارد و garbage collector حافظهٔ heap را مدیریت می‌کند."],
        "// Pointer Initialization\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    x := 10\n    p := &x\n    *p = 20\n    q := &x\n    fmt.Println(x, p == q)\n}",
        "20 true",
        "قبل از dereference کردن اشاره‌گر، nil بودن آن را بررسی کنید.");

    add(331, "Pointers to Variables", "در این درس «Pointers to Variables» را در Go بررسی می‌کنیم. این بخش اشاره‌گرها، عملگرهای & و *، اشاره‌گر nil، اشاره‌گر به struct و slice و مدیریت حافظه را توضیح می‌دهد.",
        ["Pointers to Variables: اشاره‌گر آدرس یک مقدار را نگه می‌دارد و برای تغییر مقدار در تابع یا جلوگیری از کپی ساختار بزرگ مفید است.","مثال «Pointers to Variables» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","Go اشاره‌گر حساب ندارد و garbage collector حافظهٔ heap را مدیریت می‌کند."],
        "// Pointers to Variables\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    x := 10\n    p := &x\n    *p = 20\n    q := &x\n    fmt.Println(x, p == q)\n}",
        "20 true",
        "قبل از dereference کردن اشاره‌گر، nil بودن آن را بررسی کنید.");

    add(332, "Pointers to Structs", "در این درس «Pointers to Structs» را در Go بررسی می‌کنیم. این بخش اشاره‌گرها، عملگرهای & و *، اشاره‌گر nil، اشاره‌گر به struct و slice و مدیریت حافظه را توضیح می‌دهد.",
        ["Pointers to Structs: اشاره‌گر آدرس یک مقدار را نگه می‌دارد و برای تغییر مقدار در تابع یا جلوگیری از کپی ساختار بزرگ مفید است.","مثال «Pointers to Structs» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","Go اشاره‌گر حساب ندارد و garbage collector حافظهٔ heap را مدیریت می‌کند."],
        "// Pointers to Structs\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    x := 10\n    p := &x\n    *p = 20\n    q := &x\n    fmt.Println(x, p == q)\n}",
        "20 true",
        "قبل از dereference کردن اشاره‌گر، nil بودن آن را بررسی کنید.");

    add(333, "Pointers to Arrays", "در این درس «Pointers to Arrays» را در Go بررسی می‌کنیم. این بخش اشاره‌گرها، عملگرهای & و *، اشاره‌گر nil، اشاره‌گر به struct و slice و مدیریت حافظه را توضیح می‌دهد.",
        ["Pointers to Arrays: اشاره‌گر آدرس یک مقدار را نگه می‌دارد و برای تغییر مقدار در تابع یا جلوگیری از کپی ساختار بزرگ مفید است.","مثال «Pointers to Arrays» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","Go اشاره‌گر حساب ندارد و garbage collector حافظهٔ heap را مدیریت می‌کند."],
        "// Pointers to Arrays\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    x := 10\n    p := &x\n    *p = 20\n    q := &x\n    fmt.Println(x, p == q)\n}",
        "20 true",
        "قبل از dereference کردن اشاره‌گر، nil بودن آن را بررسی کنید.");

    add(334, "Pointers to Slices", "در این درس «Pointers to Slices» را در Go بررسی می‌کنیم. این بخش اشاره‌گرها، عملگرهای & و *، اشاره‌گر nil، اشاره‌گر به struct و slice و مدیریت حافظه را توضیح می‌دهد.",
        ["Pointers to Slices: اشاره‌گر آدرس یک مقدار را نگه می‌دارد و برای تغییر مقدار در تابع یا جلوگیری از کپی ساختار بزرگ مفید است.","مثال «Pointers to Slices» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","Go اشاره‌گر حساب ندارد و garbage collector حافظهٔ heap را مدیریت می‌کند."],
        "// Pointers to Slices\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    x := 10\n    p := &x\n    *p = 20\n    q := &x\n    fmt.Println(x, p == q)\n}",
        "20 true",
        "قبل از dereference کردن اشاره‌گر، nil بودن آن را بررسی کنید.");

    add(335, "Pointers as Function Parameters", "در این درس «Pointers as Function Parameters» را در Go بررسی می‌کنیم. این بخش اشاره‌گرها، عملگرهای & و *، اشاره‌گر nil، اشاره‌گر به struct و slice و مدیریت حافظه را توضیح می‌دهد.",
        ["Pointers as Function Parameters: اشاره‌گر آدرس یک مقدار را نگه می‌دارد و برای تغییر مقدار در تابع یا جلوگیری از کپی ساختار بزرگ مفید است.","مثال «Pointers as Function Parameters» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","Go اشاره‌گر حساب ندارد و garbage collector حافظهٔ heap را مدیریت می‌کند."],
        "// Pointers as Function Parameters\npackage main\n\nimport \"fmt\"\n\ntype User struct { Name string }\n\nfunc rename(u *User) { u.Name = \"Sara\" }\n\nfunc main() {\n    u := User{Name: \"Ali\"}\n    rename(&u)\n    fmt.Println(u.Name)\n}",
        "Sara",
        "قبل از dereference کردن اشاره‌گر، nil بودن آن را بررسی کنید.");

    add(336, "Pointer Receivers", "در این درس «Pointer Receivers» را در Go بررسی می‌کنیم. این بخش اشاره‌گرها، عملگرهای & و *، اشاره‌گر nil، اشاره‌گر به struct و slice و مدیریت حافظه را توضیح می‌دهد.",
        ["Pointer Receivers: اشاره‌گر آدرس یک مقدار را نگه می‌دارد و برای تغییر مقدار در تابع یا جلوگیری از کپی ساختار بزرگ مفید است.","مثال «Pointer Receivers» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","Go اشاره‌گر حساب ندارد و garbage collector حافظهٔ heap را مدیریت می‌کند."],
        "// Pointer Receivers\npackage main\n\nimport \"fmt\"\n\ntype User struct { Name string }\n\nfunc rename(u *User) { u.Name = \"Sara\" }\n\nfunc main() {\n    u := User{Name: \"Ali\"}\n    rename(&u)\n    fmt.Println(u.Name)\n}",
        "Sara",
        "قبل از dereference کردن اشاره‌گر، nil بودن آن را بررسی کنید.");

    add(337, "Pointer Semantics", "در این درس «Pointer Semantics» را در Go بررسی می‌کنیم. این بخش اشاره‌گرها، عملگرهای & و *، اشاره‌گر nil، اشاره‌گر به struct و slice و مدیریت حافظه را توضیح می‌دهد.",
        ["Pointer Semantics: اشاره‌گر آدرس یک مقدار را نگه می‌دارد و برای تغییر مقدار در تابع یا جلوگیری از کپی ساختار بزرگ مفید است.","مثال «Pointer Semantics» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","Go اشاره‌گر حساب ندارد و garbage collector حافظهٔ heap را مدیریت می‌کند."],
        "// Pointer Semantics\npackage main\n\nimport \"fmt\"\n\ntype User struct { Name string }\n\nfunc rename(u *User) { u.Name = \"Sara\" }\n\nfunc main() {\n    u := User{Name: \"Ali\"}\n    rename(&u)\n    fmt.Println(u.Name)\n}",
        "Sara",
        "قبل از dereference کردن اشاره‌گر، nil بودن آن را بررسی کنید.");

    add(338, "Pointer Equality", "در این درس «Pointer Equality» را در Go بررسی می‌کنیم. این بخش اشاره‌گرها، عملگرهای & و *، اشاره‌گر nil، اشاره‌گر به struct و slice و مدیریت حافظه را توضیح می‌دهد.",
        ["Pointer Equality: اشاره‌گر آدرس یک مقدار را نگه می‌دارد و برای تغییر مقدار در تابع یا جلوگیری از کپی ساختار بزرگ مفید است.","مثال «Pointer Equality» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","Go اشاره‌گر حساب ندارد و garbage collector حافظهٔ heap را مدیریت می‌کند."],
        "// Pointer Equality\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    x := 10\n    p := &x\n    *p = 20\n    q := &x\n    fmt.Println(x, p == q)\n}",
        "20 true",
        "قبل از dereference کردن اشاره‌گر، nil بودن آن را بررسی کنید.");

    add(339, "Pointer Safety", "در این درس «Pointer Safety» را در Go بررسی می‌کنیم. این بخش اشاره‌گرها، عملگرهای & و *، اشاره‌گر nil، اشاره‌گر به struct و slice و مدیریت حافظه را توضیح می‌دهد.",
        ["Pointer Safety: اشاره‌گر آدرس یک مقدار را نگه می‌دارد و برای تغییر مقدار در تابع یا جلوگیری از کپی ساختار بزرگ مفید است.","مثال «Pointer Safety» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","Go اشاره‌گر حساب ندارد و garbage collector حافظهٔ heap را مدیریت می‌کند."],
        "// Pointer Safety\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    x := 10\n    p := &x\n    *p = 20\n    q := &x\n    fmt.Println(x, p == q)\n}",
        "20 true",
        "قبل از dereference کردن اشاره‌گر، nil بودن آن را بررسی کنید.");

    add(340, "Memory Management", "در این درس «Memory Management» را در Go بررسی می‌کنیم. این بخش اشاره‌گرها، عملگرهای & و *، اشاره‌گر nil، اشاره‌گر به struct و slice و مدیریت حافظه را توضیح می‌دهد.",
        ["Memory Management: اشاره‌گر آدرس یک مقدار را نگه می‌دارد و برای تغییر مقدار در تابع یا جلوگیری از کپی ساختار بزرگ مفید است.","مثال «Memory Management» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","Go اشاره‌گر حساب ندارد و garbage collector حافظهٔ heap را مدیریت می‌کند."],
        "// Memory Management\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var p *int\n    if p == nil {\n        fmt.Println(\"nil pointer\")\n    }\n    value := new(int)\n    *value = 5\n    fmt.Println(*value)\n}",
        "nil pointer\n5",
        "قبل از dereference کردن اشاره‌گر، nil بودن آن را بررسی کنید.");

    add(341, "Escape Analysis", "در این درس «Escape Analysis» را در Go بررسی می‌کنیم. این بخش اشاره‌گرها، عملگرهای & و *، اشاره‌گر nil، اشاره‌گر به struct و slice و مدیریت حافظه را توضیح می‌دهد.",
        ["Escape Analysis: اشاره‌گر آدرس یک مقدار را نگه می‌دارد و برای تغییر مقدار در تابع یا جلوگیری از کپی ساختار بزرگ مفید است.","مثال «Escape Analysis» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","Go اشاره‌گر حساب ندارد و garbage collector حافظهٔ heap را مدیریت می‌کند."],
        "// Escape Analysis\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var p *int\n    if p == nil {\n        fmt.Println(\"nil pointer\")\n    }\n    value := new(int)\n    *value = 5\n    fmt.Println(*value)\n}",
        "nil pointer\n5",
        "قبل از dereference کردن اشاره‌گر، nil بودن آن را بررسی کنید.");

    add(342, "Stack and Heap Allocation", "در این درس «Stack and Heap Allocation» را در Go بررسی می‌کنیم. این بخش اشاره‌گرها، عملگرهای & و *، اشاره‌گر nil، اشاره‌گر به struct و slice و مدیریت حافظه را توضیح می‌دهد.",
        ["Stack and Heap Allocation: اشاره‌گر آدرس یک مقدار را نگه می‌دارد و برای تغییر مقدار در تابع یا جلوگیری از کپی ساختار بزرگ مفید است.","مثال «Stack and Heap Allocation» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","Go اشاره‌گر حساب ندارد و garbage collector حافظهٔ heap را مدیریت می‌کند."],
        "// Stack and Heap Allocation\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var p *int\n    if p == nil {\n        fmt.Println(\"nil pointer\")\n    }\n    value := new(int)\n    *value = 5\n    fmt.Println(*value)\n}",
        "nil pointer\n5",
        "قبل از dereference کردن اشاره‌گر، nil بودن آن را بررسی کنید.");

    add(343, "Garbage Collection", "در این درس «Garbage Collection» را در Go بررسی می‌کنیم. این بخش اشاره‌گرها، عملگرهای & و *، اشاره‌گر nil، اشاره‌گر به struct و slice و مدیریت حافظه را توضیح می‌دهد.",
        ["Garbage Collection: اشاره‌گر آدرس یک مقدار را نگه می‌دارد و برای تغییر مقدار در تابع یا جلوگیری از کپی ساختار بزرگ مفید است.","مثال «Garbage Collection» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","Go اشاره‌گر حساب ندارد و garbage collector حافظهٔ heap را مدیریت می‌کند."],
        "// Garbage Collection\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var p *int\n    if p == nil {\n        fmt.Println(\"nil pointer\")\n    }\n    value := new(int)\n    *value = 5\n    fmt.Println(*value)\n}",
        "nil pointer\n5",
        "قبل از dereference کردن اشاره‌گر، nil بودن آن را بررسی کنید.");

})();
