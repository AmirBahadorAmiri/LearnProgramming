(function () {
    const add = goGroup("Go Maps");

    add(276, "Go Maps", "در این درس «Go Maps» را در Go بررسی می‌کنیم. این بخش mapها، ساخت، دسترسی، حذف، بررسی وجود کلید، پیمایش و بستهٔ maps را معرفی می‌کند.",
        ["Go Maps: map کلیدهای قابل مقایسه را به مقدار نگاشت می‌کند و از make یا literal ساخته می‌شود.","مثال «Go Maps» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","خواندن کلید ناموجود مقدار صفر می‌دهد؛ برای تشخیص وجود از comma-ok استفاده کنید."],
        "// Go Maps\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    ages := map[string]int{\"Ali\": 20, \"Sara\": 22}\n    scores := make(map[string]int)\n    scores[\"Go\"] = 10\n    fmt.Println(ages, scores)\n}",
        "map[Ali:20 Sara:22] map[Go:10]",
        "ترتیب پیمایش map تضمین‌شده نیست و map nil قابل نوشتن نیست.");

    add(277, "Map Declaration", "در این درس «Map Declaration» را در Go بررسی می‌کنیم. این بخش mapها، ساخت، دسترسی، حذف، بررسی وجود کلید، پیمایش و بستهٔ maps را معرفی می‌کند.",
        ["Map Declaration: map کلیدهای قابل مقایسه را به مقدار نگاشت می‌کند و از make یا literal ساخته می‌شود.","مثال «Map Declaration» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","خواندن کلید ناموجود مقدار صفر می‌دهد؛ برای تشخیص وجود از comma-ok استفاده کنید."],
        "// Map Declaration\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    ages := map[string]int{\"Ali\": 20, \"Sara\": 22}\n    scores := make(map[string]int)\n    scores[\"Go\"] = 10\n    fmt.Println(ages, scores)\n}",
        "map[Ali:20 Sara:22] map[Go:10]",
        "ترتیب پیمایش map تضمین‌شده نیست و map nil قابل نوشتن نیست.");

    add(278, "Map Initialization", "در این درس «Map Initialization» را در Go بررسی می‌کنیم. این بخش mapها، ساخت، دسترسی، حذف، بررسی وجود کلید، پیمایش و بستهٔ maps را معرفی می‌کند.",
        ["Map Initialization: map کلیدهای قابل مقایسه را به مقدار نگاشت می‌کند و از make یا literal ساخته می‌شود.","مثال «Map Initialization» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","خواندن کلید ناموجود مقدار صفر می‌دهد؛ برای تشخیص وجود از comma-ok استفاده کنید."],
        "// Map Initialization\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    ages := map[string]int{\"Ali\": 20, \"Sara\": 22}\n    scores := make(map[string]int)\n    scores[\"Go\"] = 10\n    fmt.Println(ages, scores)\n}",
        "map[Ali:20 Sara:22] map[Go:10]",
        "ترتیب پیمایش map تضمین‌شده نیست و map nil قابل نوشتن نیست.");

    add(279, "Create Maps", "در این درس «Create Maps» را در Go بررسی می‌کنیم. این بخش mapها، ساخت، دسترسی، حذف، بررسی وجود کلید، پیمایش و بستهٔ maps را معرفی می‌کند.",
        ["Create Maps: map کلیدهای قابل مقایسه را به مقدار نگاشت می‌کند و از make یا literal ساخته می‌شود.","مثال «Create Maps» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","خواندن کلید ناموجود مقدار صفر می‌دهد؛ برای تشخیص وجود از comma-ok استفاده کنید."],
        "// Create Maps\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    ages := map[string]int{\"Ali\": 20, \"Sara\": 22}\n    scores := make(map[string]int)\n    scores[\"Go\"] = 10\n    fmt.Println(ages, scores)\n}",
        "map[Ali:20 Sara:22] map[Go:10]",
        "ترتیب پیمایش map تضمین‌شده نیست و map nil قابل نوشتن نیست.");

    add(280, "Map Literals", "در این درس «Map Literals» را در Go بررسی می‌کنیم. این بخش mapها، ساخت، دسترسی، حذف، بررسی وجود کلید، پیمایش و بستهٔ maps را معرفی می‌کند.",
        ["Map Literals: map کلیدهای قابل مقایسه را به مقدار نگاشت می‌کند و از make یا literal ساخته می‌شود.","مثال «Map Literals» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","خواندن کلید ناموجود مقدار صفر می‌دهد؛ برای تشخیص وجود از comma-ok استفاده کنید."],
        "// Map Literals\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    ages := map[string]int{\"Ali\": 20, \"Sara\": 22}\n    scores := make(map[string]int)\n    scores[\"Go\"] = 10\n    fmt.Println(ages, scores)\n}",
        "map[Ali:20 Sara:22] map[Go:10]",
        "ترتیب پیمایش map تضمین‌شده نیست و map nil قابل نوشتن نیست.");

    add(281, "Access Map Elements", "در این درس «Access Map Elements» را در Go بررسی می‌کنیم. این بخش mapها، ساخت، دسترسی، حذف، بررسی وجود کلید، پیمایش و بستهٔ maps را معرفی می‌کند.",
        ["Access Map Elements: map کلیدهای قابل مقایسه را به مقدار نگاشت می‌کند و از make یا literal ساخته می‌شود.","مثال «Access Map Elements» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","خواندن کلید ناموجود مقدار صفر می‌دهد؛ برای تشخیص وجود از comma-ok استفاده کنید."],
        "// Access Map Elements\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    m := map[string]int{\"a\": 1}\n    m[\"b\"] = 2\n    m[\"a\"] = 5\n    v, ok := m[\"b\"]\n    delete(m, \"a\")\n    fmt.Println(v, ok, len(m), m[\"missing\"])\n}",
        "2 true 1 0",
        "ترتیب پیمایش map تضمین‌شده نیست و map nil قابل نوشتن نیست.");

    add(282, "Add Map Elements", "در این درس «Add Map Elements» را در Go بررسی می‌کنیم. این بخش mapها، ساخت، دسترسی، حذف، بررسی وجود کلید، پیمایش و بستهٔ maps را معرفی می‌کند.",
        ["Add Map Elements: map کلیدهای قابل مقایسه را به مقدار نگاشت می‌کند و از make یا literal ساخته می‌شود.","مثال «Add Map Elements» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","خواندن کلید ناموجود مقدار صفر می‌دهد؛ برای تشخیص وجود از comma-ok استفاده کنید."],
        "// Add Map Elements\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    ages := map[string]int{\"Ali\": 20, \"Sara\": 22}\n    scores := make(map[string]int)\n    scores[\"Go\"] = 10\n    fmt.Println(ages, scores)\n}",
        "map[Ali:20 Sara:22] map[Go:10]",
        "ترتیب پیمایش map تضمین‌شده نیست و map nil قابل نوشتن نیست.");

    add(283, "Modify Map Elements", "در این درس «Modify Map Elements» را در Go بررسی می‌کنیم. این بخش mapها، ساخت، دسترسی، حذف، بررسی وجود کلید، پیمایش و بستهٔ maps را معرفی می‌کند.",
        ["Modify Map Elements: map کلیدهای قابل مقایسه را به مقدار نگاشت می‌کند و از make یا literal ساخته می‌شود.","مثال «Modify Map Elements» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","خواندن کلید ناموجود مقدار صفر می‌دهد؛ برای تشخیص وجود از comma-ok استفاده کنید."],
        "// Modify Map Elements\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    m := map[string]int{\"a\": 1}\n    m[\"b\"] = 2\n    m[\"a\"] = 5\n    v, ok := m[\"b\"]\n    delete(m, \"a\")\n    fmt.Println(v, ok, len(m), m[\"missing\"])\n}",
        "2 true 1 0",
        "ترتیب پیمایش map تضمین‌شده نیست و map nil قابل نوشتن نیست.");

    add(284, "Delete Map Elements", "در این درس «Delete Map Elements» را در Go بررسی می‌کنیم. این بخش mapها، ساخت، دسترسی، حذف، بررسی وجود کلید، پیمایش و بستهٔ maps را معرفی می‌کند.",
        ["Delete Map Elements: map کلیدهای قابل مقایسه را به مقدار نگاشت می‌کند و از make یا literal ساخته می‌شود.","مثال «Delete Map Elements» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","خواندن کلید ناموجود مقدار صفر می‌دهد؛ برای تشخیص وجود از comma-ok استفاده کنید."],
        "// Delete Map Elements\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    m := map[string]int{\"a\": 1}\n    m[\"b\"] = 2\n    m[\"a\"] = 5\n    v, ok := m[\"b\"]\n    delete(m, \"a\")\n    fmt.Println(v, ok, len(m), m[\"missing\"])\n}",
        "2 true 1 0",
        "ترتیب پیمایش map تضمین‌شده نیست و map nil قابل نوشتن نیست.");

    add(285, "Check Map Keys", "در این درس «Check Map Keys» را در Go بررسی می‌کنیم. این بخش mapها، ساخت، دسترسی، حذف، بررسی وجود کلید، پیمایش و بستهٔ maps را معرفی می‌کند.",
        ["Check Map Keys: map کلیدهای قابل مقایسه را به مقدار نگاشت می‌کند و از make یا literal ساخته می‌شود.","مثال «Check Map Keys» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","خواندن کلید ناموجود مقدار صفر می‌دهد؛ برای تشخیص وجود از comma-ok استفاده کنید."],
        "// Check Map Keys\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    m := map[string]int{\"a\": 1}\n    m[\"b\"] = 2\n    m[\"a\"] = 5\n    v, ok := m[\"b\"]\n    delete(m, \"a\")\n    fmt.Println(v, ok, len(m), m[\"missing\"])\n}",
        "2 true 1 0",
        "ترتیب پیمایش map تضمین‌شده نیست و map nil قابل نوشتن نیست.");

    add(286, "Map Lookup", "در این درس «Map Lookup» را در Go بررسی می‌کنیم. این بخش mapها، ساخت، دسترسی، حذف، بررسی وجود کلید، پیمایش و بستهٔ maps را معرفی می‌کند.",
        ["Map Lookup: map کلیدهای قابل مقایسه را به مقدار نگاشت می‌کند و از make یا literal ساخته می‌شود.","مثال «Map Lookup» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","خواندن کلید ناموجود مقدار صفر می‌دهد؛ برای تشخیص وجود از comma-ok استفاده کنید."],
        "// Map Lookup\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    m := map[string]int{\"a\": 1}\n    m[\"b\"] = 2\n    m[\"a\"] = 5\n    v, ok := m[\"b\"]\n    delete(m, \"a\")\n    fmt.Println(v, ok, len(m), m[\"missing\"])\n}",
        "2 true 1 0",
        "ترتیب پیمایش map تضمین‌شده نیست و map nil قابل نوشتن نیست.");

    add(287, "Map Iteration", "در این درس «Map Iteration» را در Go بررسی می‌کنیم. این بخش mapها، ساخت، دسترسی، حذف، بررسی وجود کلید، پیمایش و بستهٔ maps را معرفی می‌کند.",
        ["Map Iteration: map کلیدهای قابل مقایسه را به مقدار نگاشت می‌کند و از make یا literal ساخته می‌شود.","مثال «Map Iteration» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","خواندن کلید ناموجود مقدار صفر می‌دهد؛ برای تشخیص وجود از comma-ok استفاده کنید."],
        "// Map Iteration\npackage main\n\nimport \"fmt\"\n\nfunc total(m map[string]int) int {\n    sum := 0\n    for _, v := range m {\n        sum += v\n    }\n    return sum\n}\n\nfunc main() {\n    fmt.Println(total(map[string]int{\"a\": 2, \"b\": 3}))\n}",
        "5",
        "ترتیب پیمایش map تضمین‌شده نیست و map nil قابل نوشتن نیست.");

    add(288, "Map Length", "در این درس «Map Length» را در Go بررسی می‌کنیم. این بخش mapها، ساخت، دسترسی، حذف، بررسی وجود کلید، پیمایش و بستهٔ maps را معرفی می‌کند.",
        ["Map Length: map کلیدهای قابل مقایسه را به مقدار نگاشت می‌کند و از make یا literal ساخته می‌شود.","مثال «Map Length» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","خواندن کلید ناموجود مقدار صفر می‌دهد؛ برای تشخیص وجود از comma-ok استفاده کنید."],
        "// Map Length\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    m := map[string]int{\"a\": 1}\n    m[\"b\"] = 2\n    m[\"a\"] = 5\n    v, ok := m[\"b\"]\n    delete(m, \"a\")\n    fmt.Println(v, ok, len(m), m[\"missing\"])\n}",
        "2 true 1 0",
        "ترتیب پیمایش map تضمین‌شده نیست و map nil قابل نوشتن نیست.");

    add(289, "Nil Maps", "در این درس «Nil Maps» را در Go بررسی می‌کنیم. این بخش mapها، ساخت، دسترسی، حذف، بررسی وجود کلید، پیمایش و بستهٔ maps را معرفی می‌کند.",
        ["Nil Maps: map کلیدهای قابل مقایسه را به مقدار نگاشت می‌کند و از make یا literal ساخته می‌شود.","مثال «Nil Maps» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","خواندن کلید ناموجود مقدار صفر می‌دهد؛ برای تشخیص وجود از comma-ok استفاده کنید."],
        "// Nil Maps\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    ages := map[string]int{\"Ali\": 20, \"Sara\": 22}\n    scores := make(map[string]int)\n    scores[\"Go\"] = 10\n    fmt.Println(ages, scores)\n}",
        "map[Ali:20 Sara:22] map[Go:10]",
        "ترتیب پیمایش map تضمین‌شده نیست و map nil قابل نوشتن نیست.");

    add(290, "Map Key Types", "در این درس «Map Key Types» را در Go بررسی می‌کنیم. این بخش mapها، ساخت، دسترسی، حذف، بررسی وجود کلید، پیمایش و بستهٔ maps را معرفی می‌کند.",
        ["Map Key Types: map کلیدهای قابل مقایسه را به مقدار نگاشت می‌کند و از make یا literal ساخته می‌شود.","مثال «Map Key Types» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","خواندن کلید ناموجود مقدار صفر می‌دهد؛ برای تشخیص وجود از comma-ok استفاده کنید."],
        "// Map Key Types\npackage main\n\nimport \"fmt\"\n\nfunc total(m map[string]int) int {\n    sum := 0\n    for _, v := range m {\n        sum += v\n    }\n    return sum\n}\n\nfunc main() {\n    fmt.Println(total(map[string]int{\"a\": 2, \"b\": 3}))\n}",
        "5",
        "ترتیب پیمایش map تضمین‌شده نیست و map nil قابل نوشتن نیست.");

    add(291, "Map Values", "در این درس «Map Values» را در Go بررسی می‌کنیم. این بخش mapها، ساخت، دسترسی، حذف، بررسی وجود کلید، پیمایش و بستهٔ maps را معرفی می‌کند.",
        ["Map Values: map کلیدهای قابل مقایسه را به مقدار نگاشت می‌کند و از make یا literal ساخته می‌شود.","مثال «Map Values» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","خواندن کلید ناموجود مقدار صفر می‌دهد؛ برای تشخیص وجود از comma-ok استفاده کنید."],
        "// Map Values\npackage main\n\nimport \"fmt\"\n\nfunc total(m map[string]int) int {\n    sum := 0\n    for _, v := range m {\n        sum += v\n    }\n    return sum\n}\n\nfunc main() {\n    fmt.Println(total(map[string]int{\"a\": 2, \"b\": 3}))\n}",
        "5",
        "ترتیب پیمایش map تضمین‌شده نیست و map nil قابل نوشتن نیست.");

    add(292, "Maps as Function Parameters", "در این درس «Maps as Function Parameters» را در Go بررسی می‌کنیم. این بخش mapها، ساخت، دسترسی، حذف، بررسی وجود کلید، پیمایش و بستهٔ maps را معرفی می‌کند.",
        ["Maps as Function Parameters: map کلیدهای قابل مقایسه را به مقدار نگاشت می‌کند و از make یا literal ساخته می‌شود.","مثال «Maps as Function Parameters» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","خواندن کلید ناموجود مقدار صفر می‌دهد؛ برای تشخیص وجود از comma-ok استفاده کنید."],
        "// Maps as Function Parameters\npackage main\n\nimport \"fmt\"\n\nfunc total(m map[string]int) int {\n    sum := 0\n    for _, v := range m {\n        sum += v\n    }\n    return sum\n}\n\nfunc main() {\n    fmt.Println(total(map[string]int{\"a\": 2, \"b\": 3}))\n}",
        "5",
        "ترتیب پیمایش map تضمین‌شده نیست و map nil قابل نوشتن نیست.");

    add(293, "Maps Package", "در این درس «Maps Package» را در Go بررسی می‌کنیم. این بخش mapها، ساخت، دسترسی، حذف، بررسی وجود کلید، پیمایش و بستهٔ maps را معرفی می‌کند.",
        ["Maps Package: map کلیدهای قابل مقایسه را به مقدار نگاشت می‌کند و از make یا literal ساخته می‌شود.","مثال «Maps Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","خواندن کلید ناموجود مقدار صفر می‌دهد؛ برای تشخیص وجود از comma-ok استفاده کنید."],
        "// Maps Package\npackage main\n\nimport (\n    \"fmt\"\n    \"maps\"\n)\n\nfunc main() {\n    a := map[string]int{\"x\": 1, \"y\": 2}\n    b := maps.Clone(a)\n    maps.DeleteFunc(b, func(k string, v int) bool { return v == 1 })\n    fmt.Println(maps.Equal(a, b), b)\n}",
        "false map[y:2]",
        "ترتیب پیمایش map تضمین‌شده نیست و map nil قابل نوشتن نیست.");

    add(294, "maps.Clone", "در این درس «maps.Clone» را در Go بررسی می‌کنیم. این بخش mapها، ساخت، دسترسی، حذف، بررسی وجود کلید، پیمایش و بستهٔ maps را معرفی می‌کند.",
        ["maps.Clone: map کلیدهای قابل مقایسه را به مقدار نگاشت می‌کند و از make یا literal ساخته می‌شود.","مثال «maps.Clone» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","خواندن کلید ناموجود مقدار صفر می‌دهد؛ برای تشخیص وجود از comma-ok استفاده کنید."],
        "// maps.Clone\npackage main\n\nimport (\n    \"fmt\"\n    \"maps\"\n)\n\nfunc main() {\n    a := map[string]int{\"x\": 1, \"y\": 2}\n    b := maps.Clone(a)\n    maps.DeleteFunc(b, func(k string, v int) bool { return v == 1 })\n    fmt.Println(maps.Equal(a, b), b)\n}",
        "false map[y:2]",
        "ترتیب پیمایش map تضمین‌شده نیست و map nil قابل نوشتن نیست.");

    add(295, "maps.Equal", "در این درس «maps.Equal» را در Go بررسی می‌کنیم. این بخش mapها، ساخت، دسترسی، حذف، بررسی وجود کلید، پیمایش و بستهٔ maps را معرفی می‌کند.",
        ["maps.Equal: map کلیدهای قابل مقایسه را به مقدار نگاشت می‌کند و از make یا literal ساخته می‌شود.","مثال «maps.Equal» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","خواندن کلید ناموجود مقدار صفر می‌دهد؛ برای تشخیص وجود از comma-ok استفاده کنید."],
        "// maps.Equal\npackage main\n\nimport (\n    \"fmt\"\n    \"maps\"\n)\n\nfunc main() {\n    a := map[string]int{\"x\": 1, \"y\": 2}\n    b := maps.Clone(a)\n    maps.DeleteFunc(b, func(k string, v int) bool { return v == 1 })\n    fmt.Println(maps.Equal(a, b), b)\n}",
        "false map[y:2]",
        "ترتیب پیمایش map تضمین‌شده نیست و map nil قابل نوشتن نیست.");

    add(296, "maps.DeleteFunc", "در این درس «maps.DeleteFunc» را در Go بررسی می‌کنیم. این بخش mapها، ساخت، دسترسی، حذف، بررسی وجود کلید، پیمایش و بستهٔ maps را معرفی می‌کند.",
        ["maps.DeleteFunc: map کلیدهای قابل مقایسه را به مقدار نگاشت می‌کند و از make یا literal ساخته می‌شود.","مثال «maps.DeleteFunc» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","خواندن کلید ناموجود مقدار صفر می‌دهد؛ برای تشخیص وجود از comma-ok استفاده کنید."],
        "// maps.DeleteFunc\npackage main\n\nimport (\n    \"fmt\"\n    \"maps\"\n)\n\nfunc main() {\n    a := map[string]int{\"x\": 1, \"y\": 2}\n    b := maps.Clone(a)\n    maps.DeleteFunc(b, func(k string, v int) bool { return v == 1 })\n    fmt.Println(maps.Equal(a, b), b)\n}",
        "false map[y:2]",
        "ترتیب پیمایش map تضمین‌شده نیست و map nil قابل نوشتن نیست.");

    add(297, "Map Best Practices", "در این درس «Map Best Practices» را در Go بررسی می‌کنیم. این بخش mapها، ساخت، دسترسی، حذف، بررسی وجود کلید، پیمایش و بستهٔ maps را معرفی می‌کند.",
        ["Map Best Practices: map کلیدهای قابل مقایسه را به مقدار نگاشت می‌کند و از make یا literal ساخته می‌شود.","مثال «Map Best Practices» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","خواندن کلید ناموجود مقدار صفر می‌دهد؛ برای تشخیص وجود از comma-ok استفاده کنید."],
        "// Map Best Practices\npackage main\n\nimport (\n    \"fmt\"\n    \"maps\"\n)\n\nfunc main() {\n    a := map[string]int{\"x\": 1, \"y\": 2}\n    b := maps.Clone(a)\n    maps.DeleteFunc(b, func(k string, v int) bool { return v == 1 })\n    fmt.Println(maps.Equal(a, b), b)\n}",
        "false map[y:2]",
        "ترتیب پیمایش map تضمین‌شده نیست و map nil قابل نوشتن نیست.");

})();
