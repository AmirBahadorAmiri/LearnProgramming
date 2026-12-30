(function () {
    const add = swiftGroup("39. Swift Testing and Debugging");

    add(1350,
        "Swift Testing",
        "Swift Testing: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Swift Testing: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Swift Testing: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Testing\nfunc add(_ a: Int, _ b: Int) -> Int { a + b }\\nprint(add(2, 3) == 5 ? \"test passed\" : \"test failed\")",
        "test passed",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Swift Testing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1351,
        "Unit Testing",
        "Unit Testing: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Unit Testing: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Unit Testing: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Unit Testing\nfunc add(_ a: Int, _ b: Int) -> Int { a + b }\\nprint(add(2, 3) == 5 ? \"test passed\" : \"test failed\")",
        "test passed",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Unit Testing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1352,
        "Integration Testing",
        "Integration Testing: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Integration Testing: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Integration Testing: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Integration Testing\nfunc add(_ a: Int, _ b: Int) -> Int { a + b }\\nprint(add(2, 3) == 5 ? \"test passed\" : \"test failed\")",
        "test passed",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Integration Testing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1353,
        "UI Testing",
        "UI Testing: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["UI Testing: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "UI Testing: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// UI Testing\nfunc add(_ a: Int, _ b: Int) -> Int { a + b }\\nprint(add(2, 3) == 5 ? \"test passed\" : \"test failed\")",
        "test passed",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «UI Testing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1354,
        "Performance Testing",
        "Performance Testing: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Performance Testing: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Performance Testing: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Performance Testing\nfunc add(_ a: Int, _ b: Int) -> Int { a + b }\\nprint(add(2, 3) == 5 ? \"test passed\" : \"test failed\")",
        "test passed",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Performance Testing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1355,
        "Regression Testing",
        "Regression Testing: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Regression Testing: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Regression Testing: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Regression Testing\nfunc add(_ a: Int, _ b: Int) -> Int { a + b }\\nprint(add(2, 3) == 5 ? \"test passed\" : \"test failed\")",
        "test passed",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Regression Testing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1356,
        "Test-Driven Development",
        "Test-Driven Development: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Test-Driven Development: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Test-Driven Development: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Test-Driven Development\nfunc add(_ a: Int, _ b: Int) -> Int { a + b }\\nprint(add(2, 3) == 5 ? \"test passed\" : \"test failed\")",
        "test passed",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Test-Driven Development» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1357,
        "Swift Testing Framework",
        "Swift Testing Framework: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Swift Testing Framework: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Swift Testing Framework: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Testing Framework\n@Suite(\"Math\") struct MathTests {\\n    @Test(\"addition\") func addition() {\\n        #expect(2 + 3 == 5)\\n    }\\n}\\nprint(\"Swift Testing suite defined\")",
        "Swift Testing suite defined",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Swift Testing Framework» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1358,
        "Testing with Swift Testing",
        "Testing with Swift Testing: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Testing with Swift Testing: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Testing with Swift Testing: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Testing with Swift Testing\n@Suite(\"Math\") struct MathTests {\\n    @Test(\"addition\") func addition() {\\n        #expect(2 + 3 == 5)\\n    }\\n}\\nprint(\"Swift Testing suite defined\")",
        "Swift Testing suite defined",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Testing with Swift Testing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1359,
        "@Test",
        "@Test: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["@Test: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "@Test: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @Test\n@Suite(\"Math\") struct MathTests {\\n    @Test(\"addition\") func addition() {\\n        #expect(2 + 3 == 5)\\n    }\\n}\\nprint(\"Swift Testing suite defined\")",
        "Swift Testing suite defined",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «@Test» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1360,
        "@Suite",
        "@Suite: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["@Suite: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "@Suite: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @Suite\n@Suite(\"Math\") struct MathTests {\\n    @Test(\"addition\") func addition() {\\n        #expect(2 + 3 == 5)\\n    }\\n}\\nprint(\"Swift Testing suite defined\")",
        "Swift Testing suite defined",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «@Suite» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1361,
        "#expect",
        "#expect: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["#expect: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "#expect: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// #expect\nlet value: Int? = 5\\n#expect(value == 5)\\nprint(\"expectation checked\")",
        "expectation checked",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «#expect» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1362,
        "#require",
        "#require: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["#require: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "#require: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// #require\nlet value: Int? = 5\\n#expect(value == 5)\\nprint(\"expectation checked\")",
        "expectation checked",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «#require» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1363,
        "Test Traits",
        "Test Traits: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Test Traits: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Test Traits: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Test Traits\nlet inputs = [1, 2, 3]\\nprint(inputs.map { $0 * $0 })",
        "[1, 4, 9]",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Test Traits» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1364,
        "Test Parameters",
        "Test Parameters: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Test Parameters: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Test Parameters: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Test Parameters\nlet inputs = [1, 2, 3]\\nprint(inputs.map { $0 * $0 })",
        "[1, 4, 9]",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Test Parameters» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1365,
        "Parameterized Tests",
        "Parameterized Tests: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Parameterized Tests: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Parameterized Tests: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Parameterized Tests\nlet inputs = [1, 2, 3]\\nprint(inputs.map { $0 * $0 })",
        "[1, 4, 9]",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Parameterized Tests» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1366,
        "Test Organization",
        "Test Organization: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Test Organization: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Test Organization: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Test Organization\nlet tags = [\"unit\", \"fast\"]\\nprint(\"Filter tests by tag:\", tags.joined(separator: \",\"))",
        "Filter tests by tag: unit,fast",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Test Organization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1367,
        "Test Filtering",
        "Test Filtering: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Test Filtering: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Test Filtering: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Test Filtering\nlet tags = [\"unit\", \"fast\"]\\nprint(\"Filter tests by tag:\", tags.joined(separator: \",\"))",
        "Filter tests by tag: unit,fast",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Test Filtering» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1368,
        "Test Tags",
        "Test Tags: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Test Tags: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Test Tags: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Test Tags\nlet tags = [\"unit\", \"fast\"]\\nprint(\"Filter tests by tag:\", tags.joined(separator: \",\"))",
        "Filter tests by tag: unit,fast",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Test Tags» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1369,
        "Test Execution",
        "Test Execution: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Test Execution: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Test Execution: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Test Execution\nlet tags = [\"unit\", \"fast\"]\\nprint(\"Filter tests by tag:\", tags.joined(separator: \",\"))",
        "Filter tests by tag: unit,fast",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Test Execution» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1370,
        "Parallel Testing",
        "Parallel Testing: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Parallel Testing: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Parallel Testing: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Parallel Testing\nlet tags = [\"unit\", \"fast\"]\\nprint(\"Filter tests by tag:\", tags.joined(separator: \",\"))",
        "Filter tests by tag: unit,fast",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Parallel Testing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1371,
        "Async Testing",
        "Async Testing: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Async Testing: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Async Testing: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Async Testing\nfunc fetch() async throws -> Int { 42 }\\ndo {\\n    let value = try await fetch()\\n    print(value == 42 ? \"async test passed\" : \"failed\")\\n} catch {\\n    print(\"failed\")\\n}",
        "async test passed",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Async Testing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1372,
        "Testing Errors",
        "Testing Errors: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Testing Errors: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Testing Errors: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Testing Errors\nfunc fetch() async throws -> Int { 42 }\\ndo {\\n    let value = try await fetch()\\n    print(value == 42 ? \"async test passed\" : \"failed\")\\n} catch {\\n    print(\"failed\")\\n}",
        "async test passed",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Testing Errors» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1373,
        "Testing Throws",
        "Testing Throws: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Testing Throws: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Testing Throws: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Testing Throws\nfunc fetch() async throws -> Int { 42 }\\ndo {\\n    let value = try await fetch()\\n    print(value == 42 ? \"async test passed\" : \"failed\")\\n} catch {\\n    print(\"failed\")\\n}",
        "async test passed",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Testing Throws» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1374,
        "Testing Collections",
        "Testing Collections: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Testing Collections: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Testing Collections: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Testing Collections\nlet values = [1, 2, 3]\\nprint(values.contains(2) ? \"collection test passed\" : \"failed\")",
        "collection test passed",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Testing Collections» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1375,
        "Testing Concurrency",
        "Testing Concurrency: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Testing Concurrency: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Testing Concurrency: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Testing Concurrency\nfunc fetch() async throws -> Int { 42 }\\ndo {\\n    let value = try await fetch()\\n    print(value == 42 ? \"async test passed\" : \"failed\")\\n} catch {\\n    print(\"failed\")\\n}",
        "async test passed",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Testing Concurrency» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1376,
        "XCTest",
        "XCTest: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["XCTest: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "XCTest: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// XCTest\nimport XCTest\\nfinal class MathTests: XCTestCase {\\n    func testSum() { XCTAssert(2 + 2 == 4) }\\n}\\nprint(\"XCTestCase defined\")",
        "XCTestCase defined",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «XCTest» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1377,
        "XCTestCase",
        "XCTestCase: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["XCTestCase: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "XCTestCase: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// XCTestCase\nimport XCTest\\nfinal class MathTests: XCTestCase {\\n    func testSum() { XCTAssert(2 + 2 == 4) }\\n}\\nprint(\"XCTestCase defined\")",
        "XCTestCase defined",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «XCTestCase» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1378,
        "XCTAssert",
        "XCTAssert: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["XCTAssert: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "XCTAssert: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// XCTAssert\nimport XCTest\\nfinal class MathTests: XCTestCase {\\n    func testSum() { XCTAssert(2 + 2 == 4) }\\n}\\nprint(\"XCTestCase defined\")",
        "XCTestCase defined",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «XCTAssert» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1379,
        "XCTAssertEqual",
        "XCTAssertEqual: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["XCTAssertEqual: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "XCTAssertEqual: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// XCTAssertEqual\nprint(2 + 2 == 4, 2 + 2 != 5)",
        "true true",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «XCTAssertEqual» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1380,
        "XCTAssertNotEqual",
        "XCTAssertNotEqual: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["XCTAssertNotEqual: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "XCTAssertNotEqual: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// XCTAssertNotEqual\nprint(2 + 2 == 4, 2 + 2 != 5)",
        "true true",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «XCTAssertNotEqual» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1381,
        "XCTAssertTrue",
        "XCTAssertTrue: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["XCTAssertTrue: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "XCTAssertTrue: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// XCTAssertTrue\nprint(3 > 2, 3 < 2)",
        "true false",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «XCTAssertTrue» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1382,
        "XCTAssertFalse",
        "XCTAssertFalse: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["XCTAssertFalse: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "XCTAssertFalse: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// XCTAssertFalse\nprint(3 > 2, 3 < 2)",
        "true false",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «XCTAssertFalse» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1383,
        "XCTAssertNil",
        "XCTAssertNil: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["XCTAssertNil: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "XCTAssertNil: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// XCTAssertNil\nlet value: Int? = 1\\nprint(value == nil, value != nil)",
        "false true",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «XCTAssertNil» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1384,
        "XCTAssertNotNil",
        "XCTAssertNotNil: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["XCTAssertNotNil: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "XCTAssertNotNil: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// XCTAssertNotNil\nlet value: Int? = 1\\nprint(value == nil, value != nil)",
        "false true",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «XCTAssertNotNil» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1385,
        "XCTUnwrap",
        "XCTUnwrap: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["XCTUnwrap: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "XCTUnwrap: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// XCTUnwrap\nlet optional: Int? = 5\\nif let value = optional { print(value) }",
        "5",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «XCTUnwrap» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1386,
        "XCTFail",
        "XCTFail: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["XCTFail: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "XCTFail: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// XCTFail\nlet optional: Int? = 5\\nif let value = optional { print(value) }",
        "5",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «XCTFail» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1387,
        "XCTestExpectation",
        "XCTestExpectation: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["XCTestExpectation: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "XCTestExpectation: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// XCTestExpectation\nprint(\"XCTest supports expectations and UI tests; Swift Testing is modern and concise\")",
        "XCTest supports expectations and UI tests; Swift Testing is modern and concise",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «XCTestExpectation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1388,
        "Async XCTest",
        "Async XCTest: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Async XCTest: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Async XCTest: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Async XCTest\nprint(\"XCTest supports expectations and UI tests; Swift Testing is modern and concise\")",
        "XCTest supports expectations and UI tests; Swift Testing is modern and concise",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Async XCTest» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1389,
        "UI Testing with XCTest",
        "UI Testing with XCTest: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["UI Testing with XCTest: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "UI Testing with XCTest: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// UI Testing with XCTest\nprint(\"XCTest supports expectations and UI tests; Swift Testing is modern and concise\")",
        "XCTest supports expectations and UI tests; Swift Testing is modern and concise",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «UI Testing with XCTest» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1390,
        "XCTest vs Swift Testing",
        "XCTest vs Swift Testing: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["XCTest vs Swift Testing: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "XCTest vs Swift Testing: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// XCTest vs Swift Testing\nprint(\"XCTest supports expectations and UI tests; Swift Testing is modern and concise\")",
        "XCTest supports expectations and UI tests; Swift Testing is modern and concise",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «XCTest vs Swift Testing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1391,
        "Swift Debugging",
        "Swift Debugging: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Swift Debugging: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Swift Debugging: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Debugging\nfunc divide(_ a: Int, _ b: Int) -> Int { a / b }\\nlet result = divide(10, 2)\\nprint(result == 5 ? \"no bug\" : \"debug\")",
        "no bug",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Swift Debugging» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1392,
        "Xcode Debugger",
        "Xcode Debugger: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Xcode Debugger: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Xcode Debugger: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Xcode Debugger\nfunc divide(_ a: Int, _ b: Int) -> Int { a / b }\\nlet result = divide(10, 2)\\nprint(result == 5 ? \"no bug\" : \"debug\")",
        "no bug",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Xcode Debugger» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1393,
        "Breakpoints",
        "Breakpoints: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Breakpoints: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Breakpoints: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Breakpoints\nfunc divide(_ a: Int, _ b: Int) -> Int { a / b }\\nlet result = divide(10, 2)\\nprint(result == 5 ? \"no bug\" : \"debug\")",
        "no bug",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Breakpoints» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1394,
        "Conditional Breakpoints",
        "Conditional Breakpoints: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Conditional Breakpoints: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Conditional Breakpoints: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Conditional Breakpoints\nfunc divide(_ a: Int, _ b: Int) -> Int { a / b }\\nlet result = divide(10, 2)\\nprint(result == 5 ? \"no bug\" : \"debug\")",
        "no bug",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Conditional Breakpoints» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1395,
        "Exception Breakpoints",
        "Exception Breakpoints: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Exception Breakpoints: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Exception Breakpoints: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Exception Breakpoints\nfunc divide(_ a: Int, _ b: Int) -> Int { a / b }\\nlet result = divide(10, 2)\\nprint(result == 5 ? \"no bug\" : \"debug\")",
        "no bug",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Exception Breakpoints» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1396,
        "Step Into",
        "Step Into: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Step Into: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Step Into: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Step Into\nfunc inner(_ value: Int) -> Int { value + 1 }\\nfunc outer(_ value: Int) -> Int { inner(value) * 2 }\\nprint(outer(2))",
        "6",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Step Into» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1397,
        "Step Over",
        "Step Over: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Step Over: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Step Over: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Step Over\nfunc inner(_ value: Int) -> Int { value + 1 }\\nfunc outer(_ value: Int) -> Int { inner(value) * 2 }\\nprint(outer(2))",
        "6",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Step Over» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1398,
        "Step Out",
        "Step Out: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Step Out: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Step Out: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Step Out\nfunc inner(_ value: Int) -> Int { value + 1 }\\nfunc outer(_ value: Int) -> Int { inner(value) * 2 }\\nprint(outer(2))",
        "6",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Step Out» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1399,
        "LLDB",
        "LLDB: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["LLDB: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "LLDB: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// LLDB\nfunc inner(_ value: Int) -> Int { value + 1 }\\nfunc outer(_ value: Int) -> Int { inner(value) * 2 }\\nprint(outer(2))",
        "6",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «LLDB» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1400,
        "Debug Console",
        "Debug Console: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Debug Console: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Debug Console: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Debug Console\nfunc inner(_ value: Int) -> Int { value + 1 }\\nfunc outer(_ value: Int) -> Int { inner(value) * 2 }\\nprint(outer(2))",
        "6",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Debug Console» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1401,
        "Print Debugging",
        "Print Debugging: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Print Debugging: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Print Debugging: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Print Debugging\nlet state = [\"step\": 2]\\nprint(\"debug state:\", state)",
        "debug state: [\"step\": 2]",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Print Debugging» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1402,
        "Memory Graph Debugger",
        "Memory Graph Debugger: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Memory Graph Debugger: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Memory Graph Debugger: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Memory Graph Debugger\nlet state = [\"step\": 2]\\nprint(\"debug state:\", state)",
        "debug state: [\"step\": 2]",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Memory Graph Debugger» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1403,
        "Instruments",
        "Instruments: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Instruments: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Instruments: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Instruments\nprint(\"Instruments profiles time, allocations and leaks\")",
        "Instruments profiles time, allocations and leaks",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Instruments» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1404,
        "Time Profiler",
        "Time Profiler: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Time Profiler: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Time Profiler: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Time Profiler\nprint(\"Instruments profiles time, allocations and leaks\")",
        "Instruments profiles time, allocations and leaks",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Time Profiler» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1405,
        "Allocations Instrument",
        "Allocations Instrument: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Allocations Instrument: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Allocations Instrument: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Allocations Instrument\nprint(\"Instruments profiles time, allocations and leaks\")",
        "Instruments profiles time, allocations and leaks",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Allocations Instrument» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1406,
        "Leaks Instrument",
        "Leaks Instrument: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Leaks Instrument: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Leaks Instrument: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Leaks Instrument\nprint(\"Instruments profiles time, allocations and leaks\")",
        "Instruments profiles time, allocations and leaks",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Leaks Instrument» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1407,
        "Swift Testing Best Practices",
        "Swift Testing Best Practices: Swift Testing و XCTest چارچوب‌های تست رسمی Swift هستند و LLDB، Xcode Debugger و Instruments اشکال‌زدایی و پروفایلینگ را ممکن می‌کنند.",
        ["Swift Testing Best Practices: Swift Testing با @Test، @Suite، #expect و #require تست‌های خوانا و پارامتری می‌سازد؛ XCTest برای تست‌های کلاسیک و UI کاربرد دارد.", "Swift Testing Best Practices: Debugger با breakpoint، step و LLDB و Instruments با Time Profiler، Allocations و Leaks ابزارهای اصلی عیب‌یابی‌اند.", "این درس بخشی از «39. Swift Testing and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Testing Best Practices\nlet practice = [\"one behavior per test\", \"deterministic\", \"fast\"]\\nprint(practice.count)",
        "3",
        "هر باگ را ابتدا با یک تست بازتولید کن و سپس در سطح مناسب (unit، integration یا UI) آن را پوشش بده. (تمرین «Swift Testing Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
