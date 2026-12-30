(function () {
    const add = goGroup("Go Methods");

    add(364, "Go Methods", "در این درس «Go Methods» را در Go بررسی می‌کنیم. این بخش متدها، receiver مقداری و اشاره‌گری، method set، method expression/value و promotion را توضیح می‌دهد.",
        ["Go Methods: متد تابعی با receiver است و receiver اشاره‌گری امکان تغییر وضعیت struct را می‌دهد.","مثال «Go Methods» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","method set نوع مقداری و اشاره‌گری متفاوت است و promotion متدهای نوع embedded را در دسترس قرار می‌دهد."],
        "// Go Methods\npackage main\n\nimport \"fmt\"\n\ntype Counter struct { n int }\n\nfunc (c Counter) Value() int { return c.n }\nfunc (c *Counter) Inc() { c.n++ }\n\nfunc main() {\n    c := Counter{}\n    c.Inc()\n    fmt.Println(c.Value())\n}",
        "1",
        "برای یک نوع، receiverها را هماهنگ انتخاب کنید و از قاطی کردن value و pointer receiver بپرهیزید.");

    add(365, "Method Declaration", "در این درس «Method Declaration» را در Go بررسی می‌کنیم. این بخش متدها، receiver مقداری و اشاره‌گری، method set، method expression/value و promotion را توضیح می‌دهد.",
        ["Method Declaration: متد تابعی با receiver است و receiver اشاره‌گری امکان تغییر وضعیت struct را می‌دهد.","مثال «Method Declaration» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","method set نوع مقداری و اشاره‌گری متفاوت است و promotion متدهای نوع embedded را در دسترس قرار می‌دهد."],
        "// Method Declaration\npackage main\n\nimport \"fmt\"\n\ntype Counter struct { n int }\n\nfunc (c Counter) Value() int { return c.n }\nfunc (c *Counter) Inc() { c.n++ }\n\nfunc main() {\n    c := Counter{}\n    c.Inc()\n    fmt.Println(c.Value())\n}",
        "1",
        "برای یک نوع، receiverها را هماهنگ انتخاب کنید و از قاطی کردن value و pointer receiver بپرهیزید.");

    add(366, "Method Receivers", "در این درس «Method Receivers» را در Go بررسی می‌کنیم. این بخش متدها، receiver مقداری و اشاره‌گری، method set، method expression/value و promotion را توضیح می‌دهد.",
        ["Method Receivers: متد تابعی با receiver است و receiver اشاره‌گری امکان تغییر وضعیت struct را می‌دهد.","مثال «Method Receivers» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","method set نوع مقداری و اشاره‌گری متفاوت است و promotion متدهای نوع embedded را در دسترس قرار می‌دهد."],
        "// Method Receivers\npackage main\n\nimport \"fmt\"\n\ntype Counter struct { n int }\n\nfunc (c Counter) Value() int { return c.n }\nfunc (c *Counter) Inc() { c.n++ }\n\nfunc main() {\n    c := Counter{}\n    c.Inc()\n    fmt.Println(c.Value())\n}",
        "1",
        "برای یک نوع، receiverها را هماهنگ انتخاب کنید و از قاطی کردن value و pointer receiver بپرهیزید.");

    add(367, "Value Receivers", "در این درس «Value Receivers» را در Go بررسی می‌کنیم. این بخش متدها، receiver مقداری و اشاره‌گری، method set، method expression/value و promotion را توضیح می‌دهد.",
        ["Value Receivers: متد تابعی با receiver است و receiver اشاره‌گری امکان تغییر وضعیت struct را می‌دهد.","مثال «Value Receivers» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","method set نوع مقداری و اشاره‌گری متفاوت است و promotion متدهای نوع embedded را در دسترس قرار می‌دهد."],
        "// Value Receivers\npackage main\n\nimport \"fmt\"\n\ntype Counter struct { n int }\n\nfunc (c Counter) Value() int { return c.n }\nfunc (c *Counter) Inc() { c.n++ }\n\nfunc main() {\n    c := Counter{}\n    c.Inc()\n    fmt.Println(c.Value())\n}",
        "1",
        "برای یک نوع، receiverها را هماهنگ انتخاب کنید و از قاطی کردن value و pointer receiver بپرهیزید.");

    add(368, "Pointer Receivers", "در این درس «Pointer Receivers» را در Go بررسی می‌کنیم. این بخش متدها، receiver مقداری و اشاره‌گری، method set، method expression/value و promotion را توضیح می‌دهد.",
        ["Pointer Receivers: متد تابعی با receiver است و receiver اشاره‌گری امکان تغییر وضعیت struct را می‌دهد.","مثال «Pointer Receivers» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","method set نوع مقداری و اشاره‌گری متفاوت است و promotion متدهای نوع embedded را در دسترس قرار می‌دهد."],
        "// Pointer Receivers\npackage main\n\nimport \"fmt\"\n\ntype Counter struct { n int }\n\nfunc (c Counter) Value() int { return c.n }\nfunc (c *Counter) Inc() { c.n++ }\n\nfunc main() {\n    c := Counter{}\n    c.Inc()\n    fmt.Println(c.Value())\n}",
        "1",
        "برای یک نوع، receiverها را هماهنگ انتخاب کنید و از قاطی کردن value و pointer receiver بپرهیزید.");

    add(369, "Method Calls", "در این درس «Method Calls» را در Go بررسی می‌کنیم. این بخش متدها، receiver مقداری و اشاره‌گری، method set، method expression/value و promotion را توضیح می‌دهد.",
        ["Method Calls: متد تابعی با receiver است و receiver اشاره‌گری امکان تغییر وضعیت struct را می‌دهد.","مثال «Method Calls» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","method set نوع مقداری و اشاره‌گری متفاوت است و promotion متدهای نوع embedded را در دسترس قرار می‌دهد."],
        "// Method Calls\npackage main\n\nimport \"fmt\"\n\ntype Counter struct { n int }\n\nfunc (c Counter) Value() int { return c.n }\nfunc (c *Counter) Inc() { c.n++ }\n\nfunc main() {\n    c := Counter{}\n    c.Inc()\n    fmt.Println(c.Value())\n}",
        "1",
        "برای یک نوع، receiverها را هماهنگ انتخاب کنید و از قاطی کردن value و pointer receiver بپرهیزید.");

    add(370, "Methods on User-Defined Types", "در این درس «Methods on User-Defined Types» را در Go بررسی می‌کنیم. این بخش متدها، receiver مقداری و اشاره‌گری، method set، method expression/value و promotion را توضیح می‌دهد.",
        ["Methods on User-Defined Types: متد تابعی با receiver است و receiver اشاره‌گری امکان تغییر وضعیت struct را می‌دهد.","مثال «Methods on User-Defined Types» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","method set نوع مقداری و اشاره‌گری متفاوت است و promotion متدهای نوع embedded را در دسترس قرار می‌دهد."],
        "// Methods on User-Defined Types\npackage main\n\nimport \"fmt\"\n\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    u := User{Name: \"Ali\"}\n    f := User.Greet\n    g := u.Greet\n    fmt.Println(f(u), g())\n}",
        "Hi Ali Hi Ali",
        "برای یک نوع، receiverها را هماهنگ انتخاب کنید و از قاطی کردن value و pointer receiver بپرهیزید.");

    add(371, "Method Sets", "در این درس «Method Sets» را در Go بررسی می‌کنیم. این بخش متدها، receiver مقداری و اشاره‌گری، method set، method expression/value و promotion را توضیح می‌دهد.",
        ["Method Sets: متد تابعی با receiver است و receiver اشاره‌گری امکان تغییر وضعیت struct را می‌دهد.","مثال «Method Sets» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","method set نوع مقداری و اشاره‌گری متفاوت است و promotion متدهای نوع embedded را در دسترس قرار می‌دهد."],
        "// Method Sets\npackage main\n\nimport \"fmt\"\n\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    u := User{Name: \"Ali\"}\n    f := User.Greet\n    g := u.Greet\n    fmt.Println(f(u), g())\n}",
        "Hi Ali Hi Ali",
        "برای یک نوع، receiverها را هماهنگ انتخاب کنید و از قاطی کردن value و pointer receiver بپرهیزید.");

    add(372, "Pointer Method Sets", "در این درس «Pointer Method Sets» را در Go بررسی می‌کنیم. این بخش متدها، receiver مقداری و اشاره‌گری، method set، method expression/value و promotion را توضیح می‌دهد.",
        ["Pointer Method Sets: متد تابعی با receiver است و receiver اشاره‌گری امکان تغییر وضعیت struct را می‌دهد.","مثال «Pointer Method Sets» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","method set نوع مقداری و اشاره‌گری متفاوت است و promotion متدهای نوع embedded را در دسترس قرار می‌دهد."],
        "// Pointer Method Sets\npackage main\n\nimport \"fmt\"\n\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    u := User{Name: \"Ali\"}\n    f := User.Greet\n    g := u.Greet\n    fmt.Println(f(u), g())\n}",
        "Hi Ali Hi Ali",
        "برای یک نوع، receiverها را هماهنگ انتخاب کنید و از قاطی کردن value و pointer receiver بپرهیزید.");

    add(373, "Method Expressions", "در این درس «Method Expressions» را در Go بررسی می‌کنیم. این بخش متدها، receiver مقداری و اشاره‌گری، method set، method expression/value و promotion را توضیح می‌دهد.",
        ["Method Expressions: متد تابعی با receiver است و receiver اشاره‌گری امکان تغییر وضعیت struct را می‌دهد.","مثال «Method Expressions» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","method set نوع مقداری و اشاره‌گری متفاوت است و promotion متدهای نوع embedded را در دسترس قرار می‌دهد."],
        "// Method Expressions\npackage main\n\nimport \"fmt\"\n\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    u := User{Name: \"Ali\"}\n    f := User.Greet\n    g := u.Greet\n    fmt.Println(f(u), g())\n}",
        "Hi Ali Hi Ali",
        "برای یک نوع، receiverها را هماهنگ انتخاب کنید و از قاطی کردن value و pointer receiver بپرهیزید.");

    add(374, "Method Values", "در این درس «Method Values» را در Go بررسی می‌کنیم. این بخش متدها، receiver مقداری و اشاره‌گری، method set، method expression/value و promotion را توضیح می‌دهد.",
        ["Method Values: متد تابعی با receiver است و receiver اشاره‌گری امکان تغییر وضعیت struct را می‌دهد.","مثال «Method Values» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","method set نوع مقداری و اشاره‌گری متفاوت است و promotion متدهای نوع embedded را در دسترس قرار می‌دهد."],
        "// Method Values\npackage main\n\nimport \"fmt\"\n\ntype Counter struct { n int }\n\nfunc (c Counter) Value() int { return c.n }\nfunc (c *Counter) Inc() { c.n++ }\n\nfunc main() {\n    c := Counter{}\n    c.Inc()\n    fmt.Println(c.Value())\n}",
        "1",
        "برای یک نوع، receiverها را هماهنگ انتخاب کنید و از قاطی کردن value و pointer receiver بپرهیزید.");

    add(375, "Method Promotion", "در این درس «Method Promotion» را در Go بررسی می‌کنیم. این بخش متدها، receiver مقداری و اشاره‌گری، method set، method expression/value و promotion را توضیح می‌دهد.",
        ["Method Promotion: متد تابعی با receiver است و receiver اشاره‌گری امکان تغییر وضعیت struct را می‌دهد.","مثال «Method Promotion» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","method set نوع مقداری و اشاره‌گری متفاوت است و promotion متدهای نوع embedded را در دسترس قرار می‌دهد."],
        "// Method Promotion\npackage main\n\nimport \"fmt\"\n\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    u := User{Name: \"Ali\"}\n    f := User.Greet\n    g := u.Greet\n    fmt.Println(f(u), g())\n}",
        "Hi Ali Hi Ali",
        "برای یک نوع، receiverها را هماهنگ انتخاب کنید و از قاطی کردن value و pointer receiver بپرهیزید.");

    add(376, "Embedded Type Methods", "در این درس «Embedded Type Methods» را در Go بررسی می‌کنیم. این بخش متدها، receiver مقداری و اشاره‌گری، method set، method expression/value و promotion را توضیح می‌دهد.",
        ["Embedded Type Methods: متد تابعی با receiver است و receiver اشاره‌گری امکان تغییر وضعیت struct را می‌دهد.","مثال «Embedded Type Methods» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","method set نوع مقداری و اشاره‌گری متفاوت است و promotion متدهای نوع embedded را در دسترس قرار می‌دهد."],
        "// Embedded Type Methods\npackage main\n\nimport \"fmt\"\n\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    u := User{Name: \"Ali\"}\n    f := User.Greet\n    g := u.Greet\n    fmt.Println(f(u), g())\n}",
        "Hi Ali Hi Ali",
        "برای یک نوع، receiverها را هماهنگ انتخاب کنید و از قاطی کردن value و pointer receiver بپرهیزید.");

    add(377, "Method Overriding Concepts", "در این درس «Method Overriding Concepts» را در Go بررسی می‌کنیم. این بخش متدها، receiver مقداری و اشاره‌گری، method set، method expression/value و promotion را توضیح می‌دهد.",
        ["Method Overriding Concepts: متد تابعی با receiver است و receiver اشاره‌گری امکان تغییر وضعیت struct را می‌دهد.","مثال «Method Overriding Concepts» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","method set نوع مقداری و اشاره‌گری متفاوت است و promotion متدهای نوع embedded را در دسترس قرار می‌دهد."],
        "// Method Overriding Concepts\npackage main\n\nimport \"fmt\"\n\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    u := User{Name: \"Ali\"}\n    f := User.Greet\n    g := u.Greet\n    fmt.Println(f(u), g())\n}",
        "Hi Ali Hi Ali",
        "برای یک نوع، receiverها را هماهنگ انتخاب کنید و از قاطی کردن value و pointer receiver بپرهیزید.");

    add(378, "Methods and Interfaces", "در این درس «Methods and Interfaces» را در Go بررسی می‌کنیم. این بخش متدها، receiver مقداری و اشاره‌گری، method set، method expression/value و promotion را توضیح می‌دهد.",
        ["Methods and Interfaces: متد تابعی با receiver است و receiver اشاره‌گری امکان تغییر وضعیت struct را می‌دهد.","مثال «Methods and Interfaces» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","method set نوع مقداری و اشاره‌گری متفاوت است و promotion متدهای نوع embedded را در دسترس قرار می‌دهد."],
        "// Methods and Interfaces\npackage main\n\nimport \"fmt\"\n\ntype User struct { Name string }\n\nfunc (u User) Greet() string { return \"Hi \" + u.Name }\n\nfunc main() {\n    u := User{Name: \"Ali\"}\n    f := User.Greet\n    g := u.Greet\n    fmt.Println(f(u), g())\n}",
        "Hi Ali Hi Ali",
        "برای یک نوع، receiverها را هماهنگ انتخاب کنید و از قاطی کردن value و pointer receiver بپرهیزید.");

})();
