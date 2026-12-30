(function () {
    const add = goGroup("Go Structs");

    add(344, "Go Struct", "در این درس «Go Struct» را در Go بررسی می‌کنیم. این بخش ساختارها، فیلدها، مقداردهی، struct بی‌نام، تودرتو، embedding، tag و مقایسه را توضیح می‌دهد.",
        ["Go Struct: struct مجموعه‌ای از فیلدهای نام‌دار با نوع‌های مشخص است و با literal یا نام فیلد مقداردهی می‌شود.","مثال «Go Struct» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","struct بدون tag برای انکودینگ و بدون فیلد غیرقابل مقایسه با == قابل مقایسه است."],
        "// Go Struct\npackage main\n\nimport \"fmt\"\n\ntype User struct {\n    Name string\n    Age  int\n}\n\nfunc main() {\n    u := User{Name: \"Ali\", Age: 20}\n    u.Age++\n    fmt.Println(u.Name, u.Age)\n}",
        "Ali 21",
        "برای ارسال ساختار بزرگ به تابع یا تغییر آن از اشاره‌گر به struct استفاده کنید.");

    add(345, "Struct Declaration", "در این درس «Struct Declaration» را در Go بررسی می‌کنیم. این بخش ساختارها، فیلدها، مقداردهی، struct بی‌نام، تودرتو، embedding، tag و مقایسه را توضیح می‌دهد.",
        ["Struct Declaration: struct مجموعه‌ای از فیلدهای نام‌دار با نوع‌های مشخص است و با literal یا نام فیلد مقداردهی می‌شود.","مثال «Struct Declaration» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","struct بدون tag برای انکودینگ و بدون فیلد غیرقابل مقایسه با == قابل مقایسه است."],
        "// Struct Declaration\npackage main\n\nimport \"fmt\"\n\ntype User struct {\n    Name string\n    Age  int\n}\n\nfunc main() {\n    u := User{Name: \"Ali\", Age: 20}\n    u.Age++\n    fmt.Println(u.Name, u.Age)\n}",
        "Ali 21",
        "برای ارسال ساختار بزرگ به تابع یا تغییر آن از اشاره‌گر به struct استفاده کنید.");

    add(346, "Struct Types", "در این درس «Struct Types» را در Go بررسی می‌کنیم. این بخش ساختارها، فیلدها، مقداردهی، struct بی‌نام، تودرتو، embedding، tag و مقایسه را توضیح می‌دهد.",
        ["Struct Types: struct مجموعه‌ای از فیلدهای نام‌دار با نوع‌های مشخص است و با literal یا نام فیلد مقداردهی می‌شود.","مثال «Struct Types» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","struct بدون tag برای انکودینگ و بدون فیلد غیرقابل مقایسه با == قابل مقایسه است."],
        "// Struct Types\npackage main\n\nimport \"fmt\"\n\ntype User struct {\n    Name string\n    Age  int\n}\n\nfunc main() {\n    u := User{Name: \"Ali\", Age: 20}\n    u.Age++\n    fmt.Println(u.Name, u.Age)\n}",
        "Ali 21",
        "برای ارسال ساختار بزرگ به تابع یا تغییر آن از اشاره‌گر به struct استفاده کنید.");

    add(347, "Struct Fields", "در این درس «Struct Fields» را در Go بررسی می‌کنیم. این بخش ساختارها، فیلدها، مقداردهی، struct بی‌نام، تودرتو، embedding، tag و مقایسه را توضیح می‌دهد.",
        ["Struct Fields: struct مجموعه‌ای از فیلدهای نام‌دار با نوع‌های مشخص است و با literal یا نام فیلد مقداردهی می‌شود.","مثال «Struct Fields» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","struct بدون tag برای انکودینگ و بدون فیلد غیرقابل مقایسه با == قابل مقایسه است."],
        "// Struct Fields\npackage main\n\nimport \"fmt\"\n\ntype User struct {\n    Name string\n    Age  int\n}\n\nfunc main() {\n    u := User{Name: \"Ali\", Age: 20}\n    u.Age++\n    fmt.Println(u.Name, u.Age)\n}",
        "Ali 21",
        "برای ارسال ساختار بزرگ به تابع یا تغییر آن از اشاره‌گر به struct استفاده کنید.");

    add(348, "Struct Initialization", "در این درس «Struct Initialization» را در Go بررسی می‌کنیم. این بخش ساختارها، فیلدها، مقداردهی، struct بی‌نام، تودرتو، embedding، tag و مقایسه را توضیح می‌دهد.",
        ["Struct Initialization: struct مجموعه‌ای از فیلدهای نام‌دار با نوع‌های مشخص است و با literal یا نام فیلد مقداردهی می‌شود.","مثال «Struct Initialization» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","struct بدون tag برای انکودینگ و بدون فیلد غیرقابل مقایسه با == قابل مقایسه است."],
        "// Struct Initialization\npackage main\n\nimport \"fmt\"\n\ntype User struct {\n    Name string\n    Age  int\n}\n\nfunc main() {\n    u := User{Name: \"Ali\", Age: 20}\n    u.Age++\n    fmt.Println(u.Name, u.Age)\n}",
        "Ali 21",
        "برای ارسال ساختار بزرگ به تابع یا تغییر آن از اشاره‌گر به struct استفاده کنید.");

    add(349, "Struct Literals", "در این درس «Struct Literals» را در Go بررسی می‌کنیم. این بخش ساختارها، فیلدها، مقداردهی، struct بی‌نام، تودرتو، embedding، tag و مقایسه را توضیح می‌دهد.",
        ["Struct Literals: struct مجموعه‌ای از فیلدهای نام‌دار با نوع‌های مشخص است و با literal یا نام فیلد مقداردهی می‌شود.","مثال «Struct Literals» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","struct بدون tag برای انکودینگ و بدون فیلد غیرقابل مقایسه با == قابل مقایسه است."],
        "// Struct Literals\npackage main\n\nimport \"fmt\"\n\ntype User struct {\n    Name string\n    Age  int\n}\n\nfunc main() {\n    u := User{Name: \"Ali\", Age: 20}\n    u.Age++\n    fmt.Println(u.Name, u.Age)\n}",
        "Ali 21",
        "برای ارسال ساختار بزرگ به تابع یا تغییر آن از اشاره‌گر به struct استفاده کنید.");

    add(350, "Named Struct Fields", "در این درس «Named Struct Fields» را در Go بررسی می‌کنیم. این بخش ساختارها، فیلدها، مقداردهی، struct بی‌نام، تودرتو، embedding، tag و مقایسه را توضیح می‌دهد.",
        ["Named Struct Fields: struct مجموعه‌ای از فیلدهای نام‌دار با نوع‌های مشخص است و با literal یا نام فیلد مقداردهی می‌شود.","مثال «Named Struct Fields» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","struct بدون tag برای انکودینگ و بدون فیلد غیرقابل مقایسه با == قابل مقایسه است."],
        "// Named Struct Fields\npackage main\n\nimport \"fmt\"\n\ntype User struct {\n    Name string\n    Age  int\n}\n\nfunc main() {\n    u := User{Name: \"Ali\", Age: 20}\n    u.Age++\n    fmt.Println(u.Name, u.Age)\n}",
        "Ali 21",
        "برای ارسال ساختار بزرگ به تابع یا تغییر آن از اشاره‌گر به struct استفاده کنید.");

    add(351, "Access Struct Fields", "در این درس «Access Struct Fields» را در Go بررسی می‌کنیم. این بخش ساختارها، فیلدها، مقداردهی، struct بی‌نام، تودرتو، embedding، tag و مقایسه را توضیح می‌دهد.",
        ["Access Struct Fields: struct مجموعه‌ای از فیلدهای نام‌دار با نوع‌های مشخص است و با literal یا نام فیلد مقداردهی می‌شود.","مثال «Access Struct Fields» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","struct بدون tag برای انکودینگ و بدون فیلد غیرقابل مقایسه با == قابل مقایسه است."],
        "// Access Struct Fields\npackage main\n\nimport \"fmt\"\n\ntype User struct {\n    Name string\n    Age  int\n}\n\nfunc main() {\n    u := User{Name: \"Ali\", Age: 20}\n    u.Age++\n    fmt.Println(u.Name, u.Age)\n}",
        "Ali 21",
        "برای ارسال ساختار بزرگ به تابع یا تغییر آن از اشاره‌گر به struct استفاده کنید.");

    add(352, "Modify Struct Fields", "در این درس «Modify Struct Fields» را در Go بررسی می‌کنیم. این بخش ساختارها، فیلدها، مقداردهی، struct بی‌نام، تودرتو، embedding، tag و مقایسه را توضیح می‌دهد.",
        ["Modify Struct Fields: struct مجموعه‌ای از فیلدهای نام‌دار با نوع‌های مشخص است و با literal یا نام فیلد مقداردهی می‌شود.","مثال «Modify Struct Fields» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","struct بدون tag برای انکودینگ و بدون فیلد غیرقابل مقایسه با == قابل مقایسه است."],
        "// Modify Struct Fields\npackage main\n\nimport \"fmt\"\n\ntype User struct {\n    Name string\n    Age  int\n}\n\nfunc main() {\n    u := User{Name: \"Ali\", Age: 20}\n    u.Age++\n    fmt.Println(u.Name, u.Age)\n}",
        "Ali 21",
        "برای ارسال ساختار بزرگ به تابع یا تغییر آن از اشاره‌گر به struct استفاده کنید.");

    add(353, "Anonymous Structs", "در این درس «Anonymous Structs» را در Go بررسی می‌کنیم. این بخش ساختارها، فیلدها، مقداردهی، struct بی‌نام، تودرتو، embedding، tag و مقایسه را توضیح می‌دهد.",
        ["Anonymous Structs: struct مجموعه‌ای از فیلدهای نام‌دار با نوع‌های مشخص است و با literal یا نام فیلد مقداردهی می‌شود.","مثال «Anonymous Structs» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","struct بدون tag برای انکودینگ و بدون فیلد غیرقابل مقایسه با == قابل مقایسه است."],
        "// Anonymous Structs\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    point := struct{ X, Y int }{X: 2, Y: 3}\n    fmt.Println(point.X + point.Y)\n}",
        "5",
        "برای ارسال ساختار بزرگ به تابع یا تغییر آن از اشاره‌گر به struct استفاده کنید.");

    add(354, "Nested Structs", "در این درس «Nested Structs» را در Go بررسی می‌کنیم. این بخش ساختارها، فیلدها، مقداردهی، struct بی‌نام، تودرتو، embedding، tag و مقایسه را توضیح می‌دهد.",
        ["Nested Structs: struct مجموعه‌ای از فیلدهای نام‌دار با نوع‌های مشخص است و با literal یا نام فیلد مقداردهی می‌شود.","مثال «Nested Structs» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","struct بدون tag برای انکودینگ و بدون فیلد غیرقابل مقایسه با == قابل مقایسه است."],
        "// Nested Structs\npackage main\n\nimport \"fmt\"\n\ntype Address struct { City string }\ntype User struct {\n    Name string\n    Address\n}\n\nfunc main() {\n    u := User{Name: \"Ali\", Address: Address{City: \"Tehran\"}}\n    fmt.Println(u.Name, u.City)\n}",
        "Ali Tehran",
        "برای ارسال ساختار بزرگ به تابع یا تغییر آن از اشاره‌گر به struct استفاده کنید.");

    add(355, "Embedded Structs", "در این درس «Embedded Structs» را در Go بررسی می‌کنیم. این بخش ساختارها، فیلدها، مقداردهی، struct بی‌نام، تودرتو، embedding، tag و مقایسه را توضیح می‌دهد.",
        ["Embedded Structs: struct مجموعه‌ای از فیلدهای نام‌دار با نوع‌های مشخص است و با literal یا نام فیلد مقداردهی می‌شود.","مثال «Embedded Structs» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","struct بدون tag برای انکودینگ و بدون فیلد غیرقابل مقایسه با == قابل مقایسه است."],
        "// Embedded Structs\npackage main\n\nimport \"fmt\"\n\ntype Address struct { City string }\ntype User struct {\n    Name string\n    Address\n}\n\nfunc main() {\n    u := User{Name: \"Ali\", Address: Address{City: \"Tehran\"}}\n    fmt.Println(u.Name, u.City)\n}",
        "Ali Tehran",
        "برای ارسال ساختار بزرگ به تابع یا تغییر آن از اشاره‌گر به struct استفاده کنید.");

    add(356, "Struct Composition", "در این درس «Struct Composition» را در Go بررسی می‌کنیم. این بخش ساختارها، فیلدها، مقداردهی، struct بی‌نام، تودرتو، embedding، tag و مقایسه را توضیح می‌دهد.",
        ["Struct Composition: struct مجموعه‌ای از فیلدهای نام‌دار با نوع‌های مشخص است و با literal یا نام فیلد مقداردهی می‌شود.","مثال «Struct Composition» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","struct بدون tag برای انکودینگ و بدون فیلد غیرقابل مقایسه با == قابل مقایسه است."],
        "// Struct Composition\npackage main\n\nimport \"fmt\"\n\ntype Address struct { City string }\ntype User struct {\n    Name string\n    Address\n}\n\nfunc main() {\n    u := User{Name: \"Ali\", Address: Address{City: \"Tehran\"}}\n    fmt.Println(u.Name, u.City)\n}",
        "Ali Tehran",
        "برای ارسال ساختار بزرگ به تابع یا تغییر آن از اشاره‌گر به struct استفاده کنید.");

    add(357, "Struct Tags", "در این درس «Struct Tags» را در Go بررسی می‌کنیم. این بخش ساختارها، فیلدها، مقداردهی، struct بی‌نام، تودرتو، embedding، tag و مقایسه را توضیح می‌دهد.",
        ["Struct Tags: struct مجموعه‌ای از فیلدهای نام‌دار با نوع‌های مشخص است و با literal یا نام فیلد مقداردهی می‌شود.","مثال «Struct Tags» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","struct بدون tag برای انکودینگ و بدون فیلد غیرقابل مقایسه با == قابل مقایسه است."],
        "// Struct Tags\npackage main\n\nimport (\n    \"encoding/json\"\n    \"fmt\"\n)\n\ntype User struct {\n    Name string `json:\"name\"`\n}\n\nfunc main() {\n    data, _ := json.Marshal(User{Name: \"Ali\"})\n    fmt.Println(string(data))\n}",
        "{\"name\":\"Ali\"}",
        "برای ارسال ساختار بزرگ به تابع یا تغییر آن از اشاره‌گر به struct استفاده کنید.");

    add(358, "Struct Methods", "در این درس «Struct Methods» را در Go بررسی می‌کنیم. این بخش ساختارها، فیلدها، مقداردهی، struct بی‌نام، تودرتو، embedding، tag و مقایسه را توضیح می‌دهد.",
        ["Struct Methods: struct مجموعه‌ای از فیلدهای نام‌دار با نوع‌های مشخص است و با literal یا نام فیلد مقداردهی می‌شود.","مثال «Struct Methods» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","struct بدون tag برای انکودینگ و بدون فیلد غیرقابل مقایسه با == قابل مقایسه است."],
        "// Struct Methods\npackage main\n\nimport \"fmt\"\n\ntype User struct {\n    Name string\n    Age  int\n}\n\nfunc main() {\n    u := User{Name: \"Ali\", Age: 20}\n    u.Age++\n    fmt.Println(u.Name, u.Age)\n}",
        "Ali 21",
        "برای ارسال ساختار بزرگ به تابع یا تغییر آن از اشاره‌گر به struct استفاده کنید.");

    add(359, "Struct Pointers", "در این درس «Struct Pointers» را در Go بررسی می‌کنیم. این بخش ساختارها، فیلدها، مقداردهی، struct بی‌نام، تودرتو، embedding، tag و مقایسه را توضیح می‌دهد.",
        ["Struct Pointers: struct مجموعه‌ای از فیلدهای نام‌دار با نوع‌های مشخص است و با literal یا نام فیلد مقداردهی می‌شود.","مثال «Struct Pointers» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","struct بدون tag برای انکودینگ و بدون فیلد غیرقابل مقایسه با == قابل مقایسه است."],
        "// Struct Pointers\npackage main\n\nimport \"fmt\"\n\ntype User struct {\n    Name string\n    Age  int\n}\n\nfunc main() {\n    u := User{Name: \"Ali\", Age: 20}\n    u.Age++\n    fmt.Println(u.Name, u.Age)\n}",
        "Ali 21",
        "برای ارسال ساختار بزرگ به تابع یا تغییر آن از اشاره‌گر به struct استفاده کنید.");

    add(360, "Struct Comparison", "در این درس «Struct Comparison» را در Go بررسی می‌کنیم. این بخش ساختارها، فیلدها، مقداردهی، struct بی‌نام، تودرتو، embedding، tag و مقایسه را توضیح می‌دهد.",
        ["Struct Comparison: struct مجموعه‌ای از فیلدهای نام‌دار با نوع‌های مشخص است و با literal یا نام فیلد مقداردهی می‌شود.","مثال «Struct Comparison» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","struct بدون tag برای انکودینگ و بدون فیلد غیرقابل مقایسه با == قابل مقایسه است."],
        "// Struct Comparison\npackage main\n\nimport \"fmt\"\n\ntype User struct {\n    Name string\n    Age  int\n}\n\nfunc main() {\n    u := User{Name: \"Ali\", Age: 20}\n    u.Age++\n    fmt.Println(u.Name, u.Age)\n}",
        "Ali 21",
        "برای ارسال ساختار بزرگ به تابع یا تغییر آن از اشاره‌گر به struct استفاده کنید.");

    add(361, "Struct Copying", "در این درس «Struct Copying» را در Go بررسی می‌کنیم. این بخش ساختارها، فیلدها، مقداردهی، struct بی‌نام، تودرتو، embedding، tag و مقایسه را توضیح می‌دهد.",
        ["Struct Copying: struct مجموعه‌ای از فیلدهای نام‌دار با نوع‌های مشخص است و با literal یا نام فیلد مقداردهی می‌شود.","مثال «Struct Copying» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","struct بدون tag برای انکودینگ و بدون فیلد غیرقابل مقایسه با == قابل مقایسه است."],
        "// Struct Copying\npackage main\n\nimport \"fmt\"\n\ntype User struct {\n    Name string\n    Age  int\n}\n\nfunc main() {\n    u := User{Name: \"Ali\", Age: 20}\n    u.Age++\n    fmt.Println(u.Name, u.Age)\n}",
        "Ali 21",
        "برای ارسال ساختار بزرگ به تابع یا تغییر آن از اشاره‌گر به struct استفاده کنید.");

    add(362, "Struct as Function Parameters", "در این درس «Struct as Function Parameters» را در Go بررسی می‌کنیم. این بخش ساختارها، فیلدها، مقداردهی، struct بی‌نام، تودرتو، embedding، tag و مقایسه را توضیح می‌دهد.",
        ["Struct as Function Parameters: struct مجموعه‌ای از فیلدهای نام‌دار با نوع‌های مشخص است و با literal یا نام فیلد مقداردهی می‌شود.","مثال «Struct as Function Parameters» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","struct بدون tag برای انکودینگ و بدون فیلد غیرقابل مقایسه با == قابل مقایسه است."],
        "// Struct as Function Parameters\npackage main\n\nimport \"fmt\"\n\ntype User struct {\n    Name string\n    Age  int\n}\n\nfunc main() {\n    u := User{Name: \"Ali\", Age: 20}\n    u.Age++\n    fmt.Println(u.Name, u.Age)\n}",
        "Ali 21",
        "برای ارسال ساختار بزرگ به تابع یا تغییر آن از اشاره‌گر به struct استفاده کنید.");

    add(363, "Struct Best Practices", "در این درس «Struct Best Practices» را در Go بررسی می‌کنیم. این بخش ساختارها، فیلدها، مقداردهی، struct بی‌نام، تودرتو، embedding، tag و مقایسه را توضیح می‌دهد.",
        ["Struct Best Practices: struct مجموعه‌ای از فیلدهای نام‌دار با نوع‌های مشخص است و با literal یا نام فیلد مقداردهی می‌شود.","مثال «Struct Best Practices» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","struct بدون tag برای انکودینگ و بدون فیلد غیرقابل مقایسه با == قابل مقایسه است."],
        "// Struct Best Practices\npackage main\n\nimport \"fmt\"\n\ntype User struct {\n    Name string\n    Age  int\n}\n\nfunc main() {\n    u := User{Name: \"Ali\", Age: 20}\n    u.Age++\n    fmt.Println(u.Name, u.Age)\n}",
        "Ali 21",
        "برای ارسال ساختار بزرگ به تابع یا تغییر آن از اشاره‌گر به struct استفاده کنید.");

})();
