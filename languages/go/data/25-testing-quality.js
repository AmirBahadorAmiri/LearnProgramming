(function () {
    const add = goGroup("Go Testing and Quality Assurance");

    add(722, "Go Testing", "در این درس «Go Testing» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Go Testing: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Go Testing» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Go Testing\npackage main\n\nimport \"testing\"\n\nfunc BenchmarkSum(b *testing.B) {\n    total := 0\n    for i := 0; i < b.N; i++ {\n        total += i\n    }\n    _ = total\n}",
        "BenchmarkSum-8\t1000000000\t0.25 ns/op",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(723, "Unit Testing", "در این درس «Unit Testing» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Unit Testing: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Unit Testing» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Unit Testing\n// math_test.go\npackage mathutil\n\nimport \"testing\"\n\nfunc Add(a, b int) int { return a + b }\n\nfunc TestAdd(t *testing.T) {\n    if Add(2, 3) != 5 {\n        t.Fatal(\"unexpected result\")\n    }\n}",
        "PASS\nok  \texample/mathutil\t0.002s",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(724, "Testing Package", "در این درس «Testing Package» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Testing Package: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Testing Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Testing Package\n// math_test.go\npackage mathutil\n\nimport \"testing\"\n\nfunc Add(a, b int) int { return a + b }\n\nfunc TestAdd(t *testing.T) {\n    if Add(2, 3) != 5 {\n        t.Fatal(\"unexpected result\")\n    }\n}",
        "PASS\nok  \texample/mathutil\t0.002s",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(725, "Test Files", "در این درس «Test Files» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Test Files: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Test Files» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Test Files\n// math_test.go\npackage mathutil\n\nimport \"testing\"\n\nfunc Add(a, b int) int { return a + b }\n\nfunc TestAdd(t *testing.T) {\n    if Add(2, 3) != 5 {\n        t.Fatal(\"unexpected result\")\n    }\n}",
        "PASS\nok  \texample/mathutil\t0.002s",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(726, "Test Functions", "در این درس «Test Functions» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Test Functions: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Test Functions» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Test Functions\n// math_test.go\npackage mathutil\n\nimport \"testing\"\n\nfunc Add(a, b int) int { return a + b }\n\nfunc TestAdd(t *testing.T) {\n    if Add(2, 3) != 5 {\n        t.Fatal(\"unexpected result\")\n    }\n}",
        "PASS\nok  \texample/mathutil\t0.002s",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(727, "Test Cases", "در این درس «Test Cases» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Test Cases: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Test Cases» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Test Cases\n// math_test.go\npackage mathutil\n\nimport \"testing\"\n\nfunc Add(a, b int) int { return a + b }\n\nfunc TestAdd(t *testing.T) {\n    if Add(2, 3) != 5 {\n        t.Fatal(\"unexpected result\")\n    }\n}",
        "PASS\nok  \texample/mathutil\t0.002s",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(728, "Test Assertions", "در این درس «Test Assertions» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Test Assertions: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Test Assertions» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Test Assertions\n// math_test.go\npackage mathutil\n\nimport \"testing\"\n\nfunc Add(a, b int) int { return a + b }\n\nfunc TestAdd(t *testing.T) {\n    if Add(2, 3) != 5 {\n        t.Fatal(\"unexpected result\")\n    }\n}",
        "PASS\nok  \texample/mathutil\t0.002s",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(729, "Table-Driven Tests", "در این درس «Table-Driven Tests» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Table-Driven Tests: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Table-Driven Tests» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Table-Driven Tests\npackage main\n\nimport (\n    \"fmt\"\n    \"testing\"\n)\n\nfunc TestMultiply(t *testing.T) {\n    cases := []struct{ a, b, want int }{\n        {2, 3, 6},\n        {0, 5, 0},\n    }\n    for _, tc := range cases {\n        t.Run(fmt.Sprintf(\"%d*%d\", tc.a, tc.b), func(t *testing.T) {\n            if tc.a*tc.b != tc.want {\n                t.Fatalf(\"got %d\", tc.a*tc.b)\n            }\n        })\n    }\n}",
        "PASS",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(730, "Subtests", "در این درس «Subtests» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Subtests: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Subtests» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Subtests\npackage main\n\nimport (\n    \"fmt\"\n    \"testing\"\n)\n\nfunc TestMultiply(t *testing.T) {\n    cases := []struct{ a, b, want int }{\n        {2, 3, 6},\n        {0, 5, 0},\n    }\n    for _, tc := range cases {\n        t.Run(fmt.Sprintf(\"%d*%d\", tc.a, tc.b), func(t *testing.T) {\n            if tc.a*tc.b != tc.want {\n                t.Fatalf(\"got %d\", tc.a*tc.b)\n            }\n        })\n    }\n}",
        "PASS",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(731, "Test Helpers", "در این درس «Test Helpers» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Test Helpers: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Test Helpers» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Test Helpers\npackage main\n\nimport (\n    \"fmt\"\n    \"testing\"\n)\n\nfunc TestMultiply(t *testing.T) {\n    cases := []struct{ a, b, want int }{\n        {2, 3, 6},\n        {0, 5, 0},\n    }\n    for _, tc := range cases {\n        t.Run(fmt.Sprintf(\"%d*%d\", tc.a, tc.b), func(t *testing.T) {\n            if tc.a*tc.b != tc.want {\n                t.Fatalf(\"got %d\", tc.a*tc.b)\n            }\n        })\n    }\n}",
        "PASS",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(732, "Test Setup and Teardown", "در این درس «Test Setup and Teardown» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Test Setup and Teardown: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Test Setup and Teardown» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Test Setup and Teardown\npackage main\n\nimport (\n    \"fmt\"\n    \"testing\"\n)\n\nfunc TestMultiply(t *testing.T) {\n    cases := []struct{ a, b, want int }{\n        {2, 3, 6},\n        {0, 5, 0},\n    }\n    for _, tc := range cases {\n        t.Run(fmt.Sprintf(\"%d*%d\", tc.a, tc.b), func(t *testing.T) {\n            if tc.a*tc.b != tc.want {\n                t.Fatalf(\"got %d\", tc.a*tc.b)\n            }\n        })\n    }\n}",
        "PASS",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(733, "Test Fixtures", "در این درس «Test Fixtures» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Test Fixtures: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Test Fixtures» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Test Fixtures\npackage main\n\nimport (\n    \"fmt\"\n    \"testing\"\n)\n\nfunc TestMultiply(t *testing.T) {\n    cases := []struct{ a, b, want int }{\n        {2, 3, 6},\n        {0, 5, 0},\n    }\n    for _, tc := range cases {\n        t.Run(fmt.Sprintf(\"%d*%d\", tc.a, tc.b), func(t *testing.T) {\n            if tc.a*tc.b != tc.want {\n                t.Fatalf(\"got %d\", tc.a*tc.b)\n            }\n        })\n    }\n}",
        "PASS",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(734, "Test Coverage", "در این درس «Test Coverage» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Test Coverage: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Test Coverage» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Test Coverage\npackage main\n\nimport \"testing\"\n\nfunc BenchmarkSum(b *testing.B) {\n    total := 0\n    for i := 0; i < b.N; i++ {\n        total += i\n    }\n    _ = total\n}",
        "BenchmarkSum-8\t1000000000\t0.25 ns/op",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(735, "go test", "در این درس «go test» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["go test: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «go test» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// go test\npackage main\n\nimport \"testing\"\n\nfunc BenchmarkSum(b *testing.B) {\n    total := 0\n    for i := 0; i < b.N; i++ {\n        total += i\n    }\n    _ = total\n}",
        "BenchmarkSum-8\t1000000000\t0.25 ns/op",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(736, "Benchmark Testing", "در این درس «Benchmark Testing» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Benchmark Testing: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Benchmark Testing» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Benchmark Testing\npackage main\n\nimport \"testing\"\n\nfunc BenchmarkSum(b *testing.B) {\n    total := 0\n    for i := 0; i < b.N; i++ {\n        total += i\n    }\n    _ = total\n}",
        "BenchmarkSum-8\t1000000000\t0.25 ns/op",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(737, "Benchmark Functions", "در این درس «Benchmark Functions» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Benchmark Functions: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Benchmark Functions» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Benchmark Functions\npackage main\n\nimport \"testing\"\n\nfunc BenchmarkSum(b *testing.B) {\n    total := 0\n    for i := 0; i < b.N; i++ {\n        total += i\n    }\n    _ = total\n}",
        "BenchmarkSum-8\t1000000000\t0.25 ns/op",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(738, "Benchmark Results", "در این درس «Benchmark Results» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Benchmark Results: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Benchmark Results» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Benchmark Results\npackage main\n\nimport \"testing\"\n\nfunc BenchmarkSum(b *testing.B) {\n    total := 0\n    for i := 0; i < b.N; i++ {\n        total += i\n    }\n    _ = total\n}",
        "BenchmarkSum-8\t1000000000\t0.25 ns/op",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(739, "Fuzz Testing", "در این درس «Fuzz Testing» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Fuzz Testing: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Fuzz Testing» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Fuzz Testing\npackage main\n\nimport \"testing\"\n\nfunc FuzzReverse(f *testing.F) {\n    f.Add(\"go\")\n    f.Fuzz(func(t *testing.T, s string) {\n        if len(s) < 0 {\n            t.Fatal(\"impossible\")\n        }\n    })\n}",
        "PASS",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(740, "Fuzzing", "در این درس «Fuzzing» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Fuzzing: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Fuzzing» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Fuzzing\npackage main\n\nimport \"testing\"\n\nfunc FuzzReverse(f *testing.F) {\n    f.Add(\"go\")\n    f.Fuzz(func(t *testing.T, s string) {\n        if len(s) < 0 {\n            t.Fatal(\"impossible\")\n        }\n    })\n}",
        "PASS",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(741, "Fuzz Functions", "در این درس «Fuzz Functions» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Fuzz Functions: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Fuzz Functions» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Fuzz Functions\npackage main\n\nimport \"testing\"\n\nfunc FuzzReverse(f *testing.F) {\n    f.Add(\"go\")\n    f.Fuzz(func(t *testing.T, s string) {\n        if len(s) < 0 {\n            t.Fatal(\"impossible\")\n        }\n    })\n}",
        "PASS",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(742, "Fuzz Corpus", "در این درس «Fuzz Corpus» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Fuzz Corpus: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Fuzz Corpus» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Fuzz Corpus\npackage main\n\nimport \"testing\"\n\nfunc FuzzReverse(f *testing.F) {\n    f.Add(\"go\")\n    f.Fuzz(func(t *testing.T, s string) {\n        if len(s) < 0 {\n            t.Fatal(\"impossible\")\n        }\n    })\n}",
        "PASS",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(743, "Example Tests", "در این درس «Example Tests» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Example Tests: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Example Tests» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Example Tests\npackage main\n\n// مثال تست HTTP:\n// srv := httptest.NewServer(handler)\n// defer srv.Close()\n// resp, _ := http.Get(srv.URL)\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"httptest runs handlers without real network\")\n}",
        "httptest runs handlers without real network",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(744, "Integration Testing", "در این درس «Integration Testing» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Integration Testing: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Integration Testing» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Integration Testing\npackage main\n\n// مثال تست HTTP:\n// srv := httptest.NewServer(handler)\n// defer srv.Close()\n// resp, _ := http.Get(srv.URL)\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"httptest runs handlers without real network\")\n}",
        "httptest runs handlers without real network",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(745, "HTTP Testing", "در این درس «HTTP Testing» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["HTTP Testing: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «HTTP Testing» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// HTTP Testing\npackage main\n\n// مثال تست HTTP:\n// srv := httptest.NewServer(handler)\n// defer srv.Close()\n// resp, _ := http.Get(srv.URL)\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"httptest runs handlers without real network\")\n}",
        "httptest runs handlers without real network",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(746, "httptest", "در این درس «httptest» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["httptest: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «httptest» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// httptest\npackage main\n\n// مثال تست HTTP:\n// srv := httptest.NewServer(handler)\n// defer srv.Close()\n// resp, _ := http.Get(srv.URL)\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"httptest runs handlers without real network\")\n}",
        "httptest runs handlers without real network",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(747, "Mocking", "در این درس «Mocking» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Mocking: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Mocking» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Mocking\npackage main\n\n// اجرای تست‌های نژاد:\n// go test ./... -race\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"run go test -race for concurrent code\")\n}",
        "run go test -race for concurrent code",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(748, "Test Doubles", "در این درس «Test Doubles» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Test Doubles: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Test Doubles» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Test Doubles\npackage main\n\n// اجرای تست‌های نژاد:\n// go test ./... -race\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"run go test -race for concurrent code\")\n}",
        "run go test -race for concurrent code",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(749, "Race Detection", "در این درس «Race Detection» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Race Detection: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Race Detection» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Race Detection\npackage main\n\n// اجرای تست‌های نژاد:\n// go test ./... -race\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"run go test -race for concurrent code\")\n}",
        "run go test -race for concurrent code",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(750, "go test -race", "در این درس «go test -race» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["go test -race: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «go test -race» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// go test -race\npackage main\n\n// اجرای تست‌های نژاد:\n// go test ./... -race\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"run go test -race for concurrent code\")\n}",
        "run go test -race for concurrent code",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(751, "Testing Concurrent Code", "در این درس «Testing Concurrent Code» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Testing Concurrent Code: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Testing Concurrent Code» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Testing Concurrent Code\npackage main\n\n// اجرای تست‌های نژاد:\n// go test ./... -race\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"run go test -race for concurrent code\")\n}",
        "run go test -race for concurrent code",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

    add(752, "Testing Best Practices", "در این درس «Testing Best Practices» را در Go بررسی می‌کنیم. این بخش تست واحد، جدول‌محور، subtest، پوشش، benchmark، fuzz، مثال‌ها، mock و race detector را پوشش می‌دهد.",
        ["Testing Best Practices: تست‌ها در فایل‌های _test.go با امضای TestXxx(t *testing.T) نوشته می‌شوند و با go test اجرا می‌شوند.","مثال «Testing Best Practices» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای منطق‌های تکراری از table-driven tests و برای حالت‌های همگام از go test -race استفاده کنید."],
        "// Testing Best Practices\npackage main\n\n// اجرای تست‌های نژاد:\n// go test ./... -race\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"run go test -race for concurrent code\")\n}",
        "run go test -race for concurrent code",
        "تست را کوتاه، مستقل و قطعی نگه دارید و نام تابع تست را توصیف‌کننده انتخاب کنید.");

})();
