(function () {
    const add = goGroup("Go Generics");

    add(405, "Go Generics", "در این درس «Go Generics» را در Go بررسی می‌کنیم. این بخش پارامترهای نوع، توابع و structهای جنریک، constraintها، unionها و استنتاج نوع را توضیح می‌دهد.",
        ["Go Generics: با type parameter کد را بدون تکرار برای نوع‌های مختلف بنویسید و constraint مناسب تعیین کنید.","مثال «Go Generics» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","از comparable برای مقایسه با == و از any یا union برای محدودهٔ نوع‌ها استفاده کنید."],
        "// Go Generics\npackage main\n\nimport \"fmt\"\n\nfunc First[T any](items []T) T {\n    return items[0]\n}\n\nfunc main() {\n    fmt.Println(First([]int{4, 5}), First([]string{\"go\", \"lang\"}))\n}",
        "4 go",
        "جنریک را وقتی به کار ببرید که منطق واقعاً مشترک است؛ از پیچیده کردن بی‌مورد پرهیز کنید.");

    add(406, "Type Parameters", "در این درس «Type Parameters» را در Go بررسی می‌کنیم. این بخش پارامترهای نوع، توابع و structهای جنریک، constraintها، unionها و استنتاج نوع را توضیح می‌دهد.",
        ["Type Parameters: با type parameter کد را بدون تکرار برای نوع‌های مختلف بنویسید و constraint مناسب تعیین کنید.","مثال «Type Parameters» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","از comparable برای مقایسه با == و از any یا union برای محدودهٔ نوع‌ها استفاده کنید."],
        "// Type Parameters\npackage main\n\nimport \"fmt\"\n\nfunc First[T any](items []T) T {\n    return items[0]\n}\n\nfunc main() {\n    fmt.Println(First([]int{4, 5}), First([]string{\"go\", \"lang\"}))\n}",
        "4 go",
        "جنریک را وقتی به کار ببرید که منطق واقعاً مشترک است؛ از پیچیده کردن بی‌مورد پرهیز کنید.");

    add(407, "Generic Functions", "در این درس «Generic Functions» را در Go بررسی می‌کنیم. این بخش پارامترهای نوع، توابع و structهای جنریک، constraintها، unionها و استنتاج نوع را توضیح می‌دهد.",
        ["Generic Functions: با type parameter کد را بدون تکرار برای نوع‌های مختلف بنویسید و constraint مناسب تعیین کنید.","مثال «Generic Functions» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","از comparable برای مقایسه با == و از any یا union برای محدودهٔ نوع‌ها استفاده کنید."],
        "// Generic Functions\npackage main\n\nimport \"fmt\"\n\nfunc First[T any](items []T) T {\n    return items[0]\n}\n\nfunc main() {\n    fmt.Println(First([]int{4, 5}), First([]string{\"go\", \"lang\"}))\n}",
        "4 go",
        "جنریک را وقتی به کار ببرید که منطق واقعاً مشترک است؛ از پیچیده کردن بی‌مورد پرهیز کنید.");

    add(408, "Generic Types", "در این درس «Generic Types» را در Go بررسی می‌کنیم. این بخش پارامترهای نوع، توابع و structهای جنریک، constraintها، unionها و استنتاج نوع را توضیح می‌دهد.",
        ["Generic Types: با type parameter کد را بدون تکرار برای نوع‌های مختلف بنویسید و constraint مناسب تعیین کنید.","مثال «Generic Types» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","از comparable برای مقایسه با == و از any یا union برای محدودهٔ نوع‌ها استفاده کنید."],
        "// Generic Types\npackage main\n\nimport \"fmt\"\n\ntype Box[T any] struct { Value T }\n\nfunc main() {\n    b := Box[int]{Value: 7}\n    fmt.Println(b.Value)\n}",
        "7",
        "جنریک را وقتی به کار ببرید که منطق واقعاً مشترک است؛ از پیچیده کردن بی‌مورد پرهیز کنید.");

    add(409, "Generic Structs", "در این درس «Generic Structs» را در Go بررسی می‌کنیم. این بخش پارامترهای نوع، توابع و structهای جنریک، constraintها، unionها و استنتاج نوع را توضیح می‌دهد.",
        ["Generic Structs: با type parameter کد را بدون تکرار برای نوع‌های مختلف بنویسید و constraint مناسب تعیین کنید.","مثال «Generic Structs» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","از comparable برای مقایسه با == و از any یا union برای محدودهٔ نوع‌ها استفاده کنید."],
        "// Generic Structs\npackage main\n\nimport \"fmt\"\n\ntype Box[T any] struct { Value T }\n\nfunc main() {\n    b := Box[int]{Value: 7}\n    fmt.Println(b.Value)\n}",
        "7",
        "جنریک را وقتی به کار ببرید که منطق واقعاً مشترک است؛ از پیچیده کردن بی‌مورد پرهیز کنید.");

    add(410, "Generic Interfaces", "در این درس «Generic Interfaces» را در Go بررسی می‌کنیم. این بخش پارامترهای نوع، توابع و structهای جنریک، constraintها، unionها و استنتاج نوع را توضیح می‌دهد.",
        ["Generic Interfaces: با type parameter کد را بدون تکرار برای نوع‌های مختلف بنویسید و constraint مناسب تعیین کنید.","مثال «Generic Interfaces» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","از comparable برای مقایسه با == و از any یا union برای محدودهٔ نوع‌ها استفاده کنید."],
        "// Generic Interfaces\npackage main\n\nimport \"fmt\"\n\ntype Getter[T any] interface {\n    Get() T\n}\n\ntype User struct { Name string }\nfunc (u User) Get() string { return u.Name }\n\nfunc printValue[T any](g Getter[T]) {\n    fmt.Println(g.Get())\n}\n\nfunc main() {\n    printValue(User{Name: \"Ali\"})\n}",
        "Ali",
        "جنریک را وقتی به کار ببرید که منطق واقعاً مشترک است؛ از پیچیده کردن بی‌مورد پرهیز کنید.");

    add(411, "Type Constraints", "در این درس «Type Constraints» را در Go بررسی می‌کنیم. این بخش پارامترهای نوع، توابع و structهای جنریک، constraintها، unionها و استنتاج نوع را توضیح می‌دهد.",
        ["Type Constraints: با type parameter کد را بدون تکرار برای نوع‌های مختلف بنویسید و constraint مناسب تعیین کنید.","مثال «Type Constraints» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","از comparable برای مقایسه با == و از any یا union برای محدودهٔ نوع‌ها استفاده کنید."],
        "// Type Constraints\npackage main\n\nimport \"fmt\"\n\ntype Number interface {\n    ~int | ~float64\n}\n\nfunc Sum[T Number](values []T) T {\n    var total T\n    for _, v := range values {\n        total += v\n    }\n    return total\n}\n\nfunc main() {\n    fmt.Println(Sum([]int{1, 2, 3}), Sum([]float64{1.5, 2.5}))\n}",
        "6 4",
        "جنریک را وقتی به کار ببرید که منطق واقعاً مشترک است؛ از پیچیده کردن بی‌مورد پرهیز کنید.");

    add(412, "Constraint Interfaces", "در این درس «Constraint Interfaces» را در Go بررسی می‌کنیم. این بخش پارامترهای نوع، توابع و structهای جنریک، constraintها، unionها و استنتاج نوع را توضیح می‌دهد.",
        ["Constraint Interfaces: با type parameter کد را بدون تکرار برای نوع‌های مختلف بنویسید و constraint مناسب تعیین کنید.","مثال «Constraint Interfaces» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","از comparable برای مقایسه با == و از any یا union برای محدودهٔ نوع‌ها استفاده کنید."],
        "// Constraint Interfaces\npackage main\n\nimport \"fmt\"\n\ntype Number interface {\n    ~int | ~float64\n}\n\nfunc Sum[T Number](values []T) T {\n    var total T\n    for _, v := range values {\n        total += v\n    }\n    return total\n}\n\nfunc main() {\n    fmt.Println(Sum([]int{1, 2, 3}), Sum([]float64{1.5, 2.5}))\n}",
        "6 4",
        "جنریک را وقتی به کار ببرید که منطق واقعاً مشترک است؛ از پیچیده کردن بی‌مورد پرهیز کنید.");

    add(413, "Type Sets", "در این درس «Type Sets» را در Go بررسی می‌کنیم. این بخش پارامترهای نوع، توابع و structهای جنریک، constraintها، unionها و استنتاج نوع را توضیح می‌دهد.",
        ["Type Sets: با type parameter کد را بدون تکرار برای نوع‌های مختلف بنویسید و constraint مناسب تعیین کنید.","مثال «Type Sets» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","از comparable برای مقایسه با == و از any یا union برای محدودهٔ نوع‌ها استفاده کنید."],
        "// Type Sets\npackage main\n\nimport \"fmt\"\n\ntype Number interface {\n    ~int | ~float64\n}\n\nfunc Sum[T Number](values []T) T {\n    var total T\n    for _, v := range values {\n        total += v\n    }\n    return total\n}\n\nfunc main() {\n    fmt.Println(Sum([]int{1, 2, 3}), Sum([]float64{1.5, 2.5}))\n}",
        "6 4",
        "جنریک را وقتی به کار ببرید که منطق واقعاً مشترک است؛ از پیچیده کردن بی‌مورد پرهیز کنید.");

    add(414, "Union Constraints", "در این درس «Union Constraints» را در Go بررسی می‌کنیم. این بخش پارامترهای نوع، توابع و structهای جنریک، constraintها، unionها و استنتاج نوع را توضیح می‌دهد.",
        ["Union Constraints: با type parameter کد را بدون تکرار برای نوع‌های مختلف بنویسید و constraint مناسب تعیین کنید.","مثال «Union Constraints» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","از comparable برای مقایسه با == و از any یا union برای محدودهٔ نوع‌ها استفاده کنید."],
        "// Union Constraints\npackage main\n\nimport \"fmt\"\n\ntype Number interface {\n    ~int | ~float64\n}\n\nfunc Sum[T Number](values []T) T {\n    var total T\n    for _, v := range values {\n        total += v\n    }\n    return total\n}\n\nfunc main() {\n    fmt.Println(Sum([]int{1, 2, 3}), Sum([]float64{1.5, 2.5}))\n}",
        "6 4",
        "جنریک را وقتی به کار ببرید که منطق واقعاً مشترک است؛ از پیچیده کردن بی‌مورد پرهیز کنید.");

    add(415, "Approximation Elements", "در این درس «Approximation Elements» را در Go بررسی می‌کنیم. این بخش پارامترهای نوع، توابع و structهای جنریک، constraintها، unionها و استنتاج نوع را توضیح می‌دهد.",
        ["Approximation Elements: با type parameter کد را بدون تکرار برای نوع‌های مختلف بنویسید و constraint مناسب تعیین کنید.","مثال «Approximation Elements» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","از comparable برای مقایسه با == و از any یا union برای محدودهٔ نوع‌ها استفاده کنید."],
        "// Approximation Elements\npackage main\n\nimport \"fmt\"\n\ntype Number interface {\n    ~int | ~float64\n}\n\nfunc Sum[T Number](values []T) T {\n    var total T\n    for _, v := range values {\n        total += v\n    }\n    return total\n}\n\nfunc main() {\n    fmt.Println(Sum([]int{1, 2, 3}), Sum([]float64{1.5, 2.5}))\n}",
        "6 4",
        "جنریک را وقتی به کار ببرید که منطق واقعاً مشترک است؛ از پیچیده کردن بی‌مورد پرهیز کنید.");

    add(416, "The comparable Constraint", "در این درس «The comparable Constraint» را در Go بررسی می‌کنیم. این بخش پارامترهای نوع، توابع و structهای جنریک، constraintها، unionها و استنتاج نوع را توضیح می‌دهد.",
        ["The comparable Constraint: با type parameter کد را بدون تکرار برای نوع‌های مختلف بنویسید و constraint مناسب تعیین کنید.","مثال «The comparable Constraint» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","از comparable برای مقایسه با == و از any یا union برای محدودهٔ نوع‌ها استفاده کنید."],
        "// The comparable Constraint\npackage main\n\nimport \"fmt\"\n\ntype Number interface {\n    ~int | ~float64\n}\n\nfunc Sum[T Number](values []T) T {\n    var total T\n    for _, v := range values {\n        total += v\n    }\n    return total\n}\n\nfunc main() {\n    fmt.Println(Sum([]int{1, 2, 3}), Sum([]float64{1.5, 2.5}))\n}",
        "6 4",
        "جنریک را وقتی به کار ببرید که منطق واقعاً مشترک است؛ از پیچیده کردن بی‌مورد پرهیز کنید.");

    add(417, "any Constraint", "در این درس «any Constraint» را در Go بررسی می‌کنیم. این بخش پارامترهای نوع، توابع و structهای جنریک، constraintها، unionها و استنتاج نوع را توضیح می‌دهد.",
        ["any Constraint: با type parameter کد را بدون تکرار برای نوع‌های مختلف بنویسید و constraint مناسب تعیین کنید.","مثال «any Constraint» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","از comparable برای مقایسه با == و از any یا union برای محدودهٔ نوع‌ها استفاده کنید."],
        "// any Constraint\npackage main\n\nimport \"fmt\"\n\nfunc First[T any](items []T) T {\n    return items[0]\n}\n\nfunc main() {\n    fmt.Println(First([]int{4, 5}), First([]string{\"go\", \"lang\"}))\n}",
        "4 go",
        "جنریک را وقتی به کار ببرید که منطق واقعاً مشترک است؛ از پیچیده کردن بی‌مورد پرهیز کنید.");

    add(418, "Generic Methods", "در این درس «Generic Methods» را در Go بررسی می‌کنیم. این بخش پارامترهای نوع، توابع و structهای جنریک، constraintها، unionها و استنتاج نوع را توضیح می‌دهد.",
        ["Generic Methods: با type parameter کد را بدون تکرار برای نوع‌های مختلف بنویسید و constraint مناسب تعیین کنید.","مثال «Generic Methods» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","از comparable برای مقایسه با == و از any یا union برای محدودهٔ نوع‌ها استفاده کنید."],
        "// Generic Methods\npackage main\n\nimport \"fmt\"\n\ntype Getter[T any] interface {\n    Get() T\n}\n\ntype User struct { Name string }\nfunc (u User) Get() string { return u.Name }\n\nfunc printValue[T any](g Getter[T]) {\n    fmt.Println(g.Get())\n}\n\nfunc main() {\n    printValue(User{Name: \"Ali\"})\n}",
        "Ali",
        "جنریک را وقتی به کار ببرید که منطق واقعاً مشترک است؛ از پیچیده کردن بی‌مورد پرهیز کنید.");

    add(419, "Type Inference", "در این درس «Type Inference» را در Go بررسی می‌کنیم. این بخش پارامترهای نوع، توابع و structهای جنریک، constraintها، unionها و استنتاج نوع را توضیح می‌دهد.",
        ["Type Inference: با type parameter کد را بدون تکرار برای نوع‌های مختلف بنویسید و constraint مناسب تعیین کنید.","مثال «Type Inference» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","از comparable برای مقایسه با == و از any یا union برای محدودهٔ نوع‌ها استفاده کنید."],
        "// Type Inference\npackage main\n\nimport \"fmt\"\n\nfunc First[T any](items []T) T {\n    return items[0]\n}\n\nfunc main() {\n    fmt.Println(First([]int{4, 5}), First([]string{\"go\", \"lang\"}))\n}",
        "4 go",
        "جنریک را وقتی به کار ببرید که منطق واقعاً مشترک است؛ از پیچیده کردن بی‌مورد پرهیز کنید.");

    add(420, "Type Argument Inference", "در این درس «Type Argument Inference» را در Go بررسی می‌کنیم. این بخش پارامترهای نوع، توابع و structهای جنریک، constraintها، unionها و استنتاج نوع را توضیح می‌دهد.",
        ["Type Argument Inference: با type parameter کد را بدون تکرار برای نوع‌های مختلف بنویسید و constraint مناسب تعیین کنید.","مثال «Type Argument Inference» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","از comparable برای مقایسه با == و از any یا union برای محدودهٔ نوع‌ها استفاده کنید."],
        "// Type Argument Inference\npackage main\n\nimport \"fmt\"\n\nfunc First[T any](items []T) T {\n    return items[0]\n}\n\nfunc main() {\n    fmt.Println(First([]int{4, 5}), First([]string{\"go\", \"lang\"}))\n}",
        "4 go",
        "جنریک را وقتی به کار ببرید که منطق واقعاً مشترک است؛ از پیچیده کردن بی‌مورد پرهیز کنید.");

    add(421, "Generic Data Structures", "در این درس «Generic Data Structures» را در Go بررسی می‌کنیم. این بخش پارامترهای نوع، توابع و structهای جنریک، constraintها، unionها و استنتاج نوع را توضیح می‌دهد.",
        ["Generic Data Structures: با type parameter کد را بدون تکرار برای نوع‌های مختلف بنویسید و constraint مناسب تعیین کنید.","مثال «Generic Data Structures» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","از comparable برای مقایسه با == و از any یا union برای محدودهٔ نوع‌ها استفاده کنید."],
        "// Generic Data Structures\npackage main\n\nimport \"fmt\"\n\ntype Box[T any] struct { Value T }\n\nfunc main() {\n    b := Box[int]{Value: 7}\n    fmt.Println(b.Value)\n}",
        "7",
        "جنریک را وقتی به کار ببرید که منطق واقعاً مشترک است؛ از پیچیده کردن بی‌مورد پرهیز کنید.");

    add(422, "Generic Algorithms", "در این درس «Generic Algorithms» را در Go بررسی می‌کنیم. این بخش پارامترهای نوع، توابع و structهای جنریک، constraintها، unionها و استنتاج نوع را توضیح می‌دهد.",
        ["Generic Algorithms: با type parameter کد را بدون تکرار برای نوع‌های مختلف بنویسید و constraint مناسب تعیین کنید.","مثال «Generic Algorithms» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","از comparable برای مقایسه با == و از any یا union برای محدودهٔ نوع‌ها استفاده کنید."],
        "// Generic Algorithms\npackage main\n\nimport \"fmt\"\n\ntype Box[T any] struct { Value T }\n\nfunc main() {\n    b := Box[int]{Value: 7}\n    fmt.Println(b.Value)\n}",
        "7",
        "جنریک را وقتی به کار ببرید که منطق واقعاً مشترک است؛ از پیچیده کردن بی‌مورد پرهیز کنید.");

    add(423, "Generic Collections", "در این درس «Generic Collections» را در Go بررسی می‌کنیم. این بخش پارامترهای نوع، توابع و structهای جنریک، constraintها، unionها و استنتاج نوع را توضیح می‌دهد.",
        ["Generic Collections: با type parameter کد را بدون تکرار برای نوع‌های مختلف بنویسید و constraint مناسب تعیین کنید.","مثال «Generic Collections» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","از comparable برای مقایسه با == و از any یا union برای محدودهٔ نوع‌ها استفاده کنید."],
        "// Generic Collections\npackage main\n\nimport \"fmt\"\n\ntype Box[T any] struct { Value T }\n\nfunc main() {\n    b := Box[int]{Value: 7}\n    fmt.Println(b.Value)\n}",
        "7",
        "جنریک را وقتی به کار ببرید که منطق واقعاً مشترک است؛ از پیچیده کردن بی‌مورد پرهیز کنید.");

    add(424, "Generic Best Practices", "در این درس «Generic Best Practices» را در Go بررسی می‌کنیم. این بخش پارامترهای نوع، توابع و structهای جنریک، constraintها، unionها و استنتاج نوع را توضیح می‌دهد.",
        ["Generic Best Practices: با type parameter کد را بدون تکرار برای نوع‌های مختلف بنویسید و constraint مناسب تعیین کنید.","مثال «Generic Best Practices» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","از comparable برای مقایسه با == و از any یا union برای محدودهٔ نوع‌ها استفاده کنید."],
        "// Generic Best Practices\npackage main\n\nimport \"fmt\"\n\ntype Getter[T any] interface {\n    Get() T\n}\n\ntype User struct { Name string }\nfunc (u User) Get() string { return u.Name }\n\nfunc printValue[T any](g Getter[T]) {\n    fmt.Println(g.Get())\n}\n\nfunc main() {\n    printValue(User{Name: \"Ali\"})\n}",
        "Ali",
        "جنریک را وقتی به کار ببرید که منطق واقعاً مشترک است؛ از پیچیده کردن بی‌مورد پرهیز کنید.");

})();
