(function () {
    const add = cppGroup("01. C++ Introduction");

    add(1,
        "What is C++?",
        "در این درس «What is C++?» را بررسی می‌کنیم؛ C++ زبانی عمومی، چندسبکی و کارآمد با کنترل دقیق بر حافظه و منابع است.",
        ["What is C++?: C++ توسط Bjarne Stroustrup از زبان C توسعه یافت و امکانات شیءگرایی و جنریک به آن افزوده شد.", "What is C++?: C++ روی سخت‌افزارهای مختلف از سیستم‌های نهفته تا ابر رایانه‌ها اجرا می‌شود.", "کاربرد عملی: از C++ برای نرم‌افزار سیستمی، بازی، موتورهای گرافیکی، تجهیزات صنعتی و برنامه‌های باکارایی بالا استفاده می‌شود."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"C++ is a compiled, multi-paradigm systems language.\";\n}\n",
        "C++ is a compiled, multi-paradigm systems language.",
        "هنگام مقایسهٔ C++ با زبان‌های دیگر به مدل حافظه و هزینهٔ انتزاع‌ها توجه کنید.",
        "cpp");

    add(2,
        "History of C++",
        "در این درس «History of C++» را بررسی می‌کنیم؛ C++ زبانی عمومی، چندسبکی و کارآمد با کنترل دقیق بر حافظه و منابع است.",
        ["History of C++: C++ توسط Bjarne Stroustrup از زبان C توسعه یافت و امکانات شیءگرایی و جنریک به آن افزوده شد.", "History of C++: C++ روی سخت‌افزارهای مختلف از سیستم‌های نهفته تا ابر رایانه‌ها اجرا می‌شود.", "کاربرد عملی: از C++ برای نرم‌افزار سیستمی، بازی، موتورهای گرافیکی، تجهیزات صنعتی و برنامه‌های باکارایی بالا استفاده می‌شود."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"C++ began in 1979 as C with Classes and was standardized in 1998.\";\n}\n",
        "C++ began in 1979 as C with Classes and was standardized in 1998.",
        "هنگام مقایسهٔ C++ با زبان‌های دیگر به مدل حافظه و هزینهٔ انتزاع‌ها توجه کنید.",
        "cpp");

    add(3,
        "Evolution of C++",
        "در این درس «Evolution of C++» را بررسی می‌کنیم؛ C++ زبانی عمومی، چندسبکی و کارآمد با کنترل دقیق بر حافظه و منابع است.",
        ["Evolution of C++: C++ توسط Bjarne Stroustrup از زبان C توسعه یافت و امکانات شیءگرایی و جنریک به آن افزوده شد.", "Evolution of C++: C++ روی سخت‌افزارهای مختلف از سیستم‌های نهفته تا ابر رایانه‌ها اجرا می‌شود.", "کاربرد عملی: از C++ برای نرم‌افزار سیستمی، بازی، موتورهای گرافیکی، تجهیزات صنعتی و برنامه‌های باکارایی بالا استفاده می‌شود."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"C++ evolves through ISO standards: C++11, 14, 17, 20, 23 and beyond.\";\n}\n",
        "C++ evolves through ISO standards: C++11, 14, 17, 20, 23 and beyond.",
        "هنگام مقایسهٔ C++ با زبان‌های دیگر به مدل حافظه و هزینهٔ انتزاع‌ها توجه کنید.",
        "cpp");

    add(4,
        "Bjarne Stroustrup and C++",
        "در این درس «Bjarne Stroustrup and C++» را بررسی می‌کنیم؛ C++ زبانی عمومی، چندسبکی و کارآمد با کنترل دقیق بر حافظه و منابع است.",
        ["Bjarne Stroustrup and C++: C++ توسط Bjarne Stroustrup از زبان C توسعه یافت و امکانات شیءگرایی و جنریک به آن افزوده شد.", "Bjarne Stroustrup and C++: C++ روی سخت‌افزارهای مختلف از سیستم‌های نهفته تا ابر رایانه‌ها اجرا می‌شود.", "کاربرد عملی: از C++ برای نرم‌افزار سیستمی، بازی، موتورهای گرافیکی، تجهیزات صنعتی و برنامه‌های باکارایی بالا استفاده می‌شود."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Bjarne Stroustrup created C++ at Bell Labs.\";\n}\n",
        "Bjarne Stroustrup created C++ at Bell Labs.",
        "هنگام مقایسهٔ C++ با زبان‌های دیگر به مدل حافظه و هزینهٔ انتزاع‌ها توجه کنید.",
        "cpp");

    add(5,
        "C++ Design Philosophy",
        "در این درس «C++ Design Philosophy» را بررسی می‌کنیم؛ C++ زبانی عمومی، چندسبکی و کارآمد با کنترل دقیق بر حافظه و منابع است.",
        ["C++ Design Philosophy: C++ توسط Bjarne Stroustrup از زبان C توسعه یافت و امکانات شیءگرایی و جنریک به آن افزوده شد.", "C++ Design Philosophy: C++ روی سخت‌افزارهای مختلف از سیستم‌های نهفته تا ابر رایانه‌ها اجرا می‌شود.", "کاربرد عملی: از C++ برای نرم‌افزار سیستمی، بازی، موتورهای گرافیکی، تجهیزات صنعتی و برنامه‌های باکارایی بالا استفاده می‌شود."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Zero-overhead abstraction, direct hardware access, and expressive code.\";\n}\n",
        "Zero-overhead abstraction, direct hardware access, and expressive code.",
        "هنگام مقایسهٔ C++ با زبان‌های دیگر به مدل حافظه و هزینهٔ انتزاع‌ها توجه کنید.",
        "cpp");

    add(6,
        "C++ Language Features",
        "در این درس «C++ Language Features» را بررسی می‌کنیم؛ C++ زبانی عمومی، چندسبکی و کارآمد با کنترل دقیق بر حافظه و منابع است.",
        ["C++ Language Features: C++ توسط Bjarne Stroustrup از زبان C توسعه یافت و امکانات شیءگرایی و جنریک به آن افزوده شد.", "C++ Language Features: C++ روی سخت‌افزارهای مختلف از سیستم‌های نهفته تا ابر رایانه‌ها اجرا می‌شود.", "کاربرد عملی: از C++ برای نرم‌افزار سیستمی، بازی، موتورهای گرافیکی، تجهیزات صنعتی و برنامه‌های باکارایی بالا استفاده می‌شود."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Classes, templates, RAII, lambdas, STL, constexpr, and concurrency.\";\n}\n",
        "Classes, templates, RAII, lambdas, STL, constexpr, and concurrency.",
        "هنگام مقایسهٔ C++ با زبان‌های دیگر به مدل حافظه و هزینهٔ انتزاع‌ها توجه کنید.",
        "cpp");

    add(7,
        "Advantages of C++",
        "در این درس «Advantages of C++» را بررسی می‌کنیم؛ C++ زبانی عمومی، چندسبکی و کارآمد با کنترل دقیق بر حافظه و منابع است.",
        ["Advantages of C++: C++ توسط Bjarne Stroustrup از زبان C توسعه یافت و امکانات شیءگرایی و جنریک به آن افزوده شد.", "Advantages of C++: C++ روی سخت‌افزارهای مختلف از سیستم‌های نهفته تا ابر رایانه‌ها اجرا می‌شود.", "کاربرد عملی: از C++ برای نرم‌افزار سیستمی، بازی، موتورهای گرافیکی، تجهیزات صنعتی و برنامه‌های باکارایی بالا استفاده می‌شود."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Performance, portability, fine-grained control, and a rich standard library.\";\n}\n",
        "Performance, portability, fine-grained control, and a rich standard library.",
        "هنگام مقایسهٔ C++ با زبان‌های دیگر به مدل حافظه و هزینهٔ انتزاع‌ها توجه کنید.",
        "cpp");

    add(8,
        "Limitations of C++",
        "در این درس «Limitations of C++» را بررسی می‌کنیم؛ C++ زبانی عمومی، چندسبکی و کارآمد با کنترل دقیق بر حافظه و منابع است.",
        ["Limitations of C++: C++ توسط Bjarne Stroustrup از زبان C توسعه یافت و امکانات شیءگرایی و جنریک به آن افزوده شد.", "Limitations of C++: C++ روی سخت‌افزارهای مختلف از سیستم‌های نهفته تا ابر رایانه‌ها اجرا می‌شود.", "کاربرد عملی: از C++ برای نرم‌افزار سیستمی، بازی، موتورهای گرافیکی، تجهیزات صنعتی و برنامه‌های باکارایی بالا استفاده می‌شود."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Manual memory risks, long compile times, and a complex feature set.\";\n}\n",
        "Manual memory risks, long compile times, and a complex feature set.",
        "هنگام مقایسهٔ C++ با زبان‌های دیگر به مدل حافظه و هزینهٔ انتزاع‌ها توجه کنید.",
        "cpp");

    add(9,
        "C++ vs C",
        "در این درس «C++ vs C» را بررسی می‌کنیم؛ C++ زبانی عمومی، چندسبکی و کارآمد با کنترل دقیق بر حافظه و منابع است.",
        ["C++ vs C: C++ توسط Bjarne Stroustrup از زبان C توسعه یافت و امکانات شیءگرایی و جنریک به آن افزوده شد.", "C++ vs C: C++ روی سخت‌افزارهای مختلف از سیستم‌های نهفته تا ابر رایانه‌ها اجرا می‌شود.", "کاربرد عملی: از C++ برای نرم‌افزار سیستمی، بازی، موتورهای گرافیکی، تجهیزات صنعتی و برنامه‌های باکارایی بالا استفاده می‌شود."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"C++ supports RAII, templates, classes, and stronger type checking.\";\n}\n",
        "C++ supports RAII, templates, classes, and stronger type checking.",
        "هنگام مقایسهٔ C++ با زبان‌های دیگر به مدل حافظه و هزینهٔ انتزاع‌ها توجه کنید.",
        "cpp");

    add(10,
        "C++ vs Java",
        "در این درس «C++ vs Java» را بررسی می‌کنیم؛ C++ زبانی عمومی، چندسبکی و کارآمد با کنترل دقیق بر حافظه و منابع است.",
        ["C++ vs Java: C++ توسط Bjarne Stroustrup از زبان C توسعه یافت و امکانات شیءگرایی و جنریک به آن افزوده شد.", "C++ vs Java: C++ روی سخت‌افزارهای مختلف از سیستم‌های نهفته تا ابر رایانه‌ها اجرا می‌شود.", "کاربرد عملی: از C++ برای نرم‌افزار سیستمی، بازی، موتورهای گرافیکی، تجهیزات صنعتی و برنامه‌های باکارایی بالا استفاده می‌شود."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"C++ compiles to native code; Java runs on the JVM with managed memory.\";\n}\n",
        "C++ compiles to native code; Java runs on the JVM with managed memory.",
        "هنگام مقایسهٔ C++ با زبان‌های دیگر به مدل حافظه و هزینهٔ انتزاع‌ها توجه کنید.",
        "cpp");

    add(11,
        "C++ vs C#",
        "در این درس «C++ vs C#» را بررسی می‌کنیم؛ C++ زبانی عمومی، چندسبکی و کارآمد با کنترل دقیق بر حافظه و منابع است.",
        ["C++ vs C#: C++ توسط Bjarne Stroustrup از زبان C توسعه یافت و امکانات شیءگرایی و جنریک به آن افزوده شد.", "C++ vs C#: C++ روی سخت‌افزارهای مختلف از سیستم‌های نهفته تا ابر رایانه‌ها اجرا می‌شود.", "کاربرد عملی: از C++ برای نرم‌افزار سیستمی، بازی، موتورهای گرافیکی، تجهیزات صنعتی و برنامه‌های باکارایی بالا استفاده می‌شود."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"C++ offers direct memory control; C# offers a managed runtime and GC.\";\n}\n",
        "C++ offers direct memory control; C# offers a managed runtime and GC.",
        "هنگام مقایسهٔ C++ با زبان‌های دیگر به مدل حافظه و هزینهٔ انتزاع‌ها توجه کنید.",
        "cpp");

    add(12,
        "C++ vs Rust",
        "در این درس «C++ vs Rust» را بررسی می‌کنیم؛ C++ زبانی عمومی، چندسبکی و کارآمد با کنترل دقیق بر حافظه و منابع است.",
        ["C++ vs Rust: C++ توسط Bjarne Stroustrup از زبان C توسعه یافت و امکانات شیءگرایی و جنریک به آن افزوده شد.", "C++ vs Rust: C++ روی سخت‌افزارهای مختلف از سیستم‌های نهفته تا ابر رایانه‌ها اجرا می‌شود.", "کاربرد عملی: از C++ برای نرم‌افزار سیستمی، بازی، موتورهای گرافیکی، تجهیزات صنعتی و برنامه‌های باکارایی بالا استفاده می‌شود."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Rust enforces memory safety at compile time; C++ trusts the programmer.\";\n}\n",
        "Rust enforces memory safety at compile time; C++ trusts the programmer.",
        "هنگام مقایسهٔ C++ با زبان‌های دیگر به مدل حافظه و هزینهٔ انتزاع‌ها توجه کنید.",
        "cpp");

    add(13,
        "Procedural Programming",
        "در این درس «Procedural Programming» را بررسی می‌کنیم؛ C++ زبانی عمومی، چندسبکی و کارآمد با کنترل دقیق بر حافظه و منابع است.",
        ["Procedural Programming: C++ توسط Bjarne Stroustrup از زبان C توسعه یافت و امکانات شیءگرایی و جنریک به آن افزوده شد.", "Procedural Programming: C++ روی سخت‌افزارهای مختلف از سیستم‌های نهفته تا ابر رایانه‌ها اجرا می‌شود.", "کاربرد عملی: از C++ برای نرم‌افزار سیستمی، بازی، موتورهای گرافیکی، تجهیزات صنعتی و برنامه‌های باکارایی بالا استفاده می‌شود."],
        "#include <iostream>\n\nint square(int x) { return x * x; }\nint main() { std::cout << square(6); }\n",
        "36",
        "هنگام مقایسهٔ C++ با زبان‌های دیگر به مدل حافظه و هزینهٔ انتزاع‌ها توجه کنید.",
        "cpp");

    add(14,
        "Object-Oriented Programming",
        "در این درس «Object-Oriented Programming» را بررسی می‌کنیم؛ C++ زبانی عمومی، چندسبکی و کارآمد با کنترل دقیق بر حافظه و منابع است.",
        ["Object-Oriented Programming: C++ توسط Bjarne Stroustrup از زبان C توسعه یافت و امکانات شیءگرایی و جنریک به آن افزوده شد.", "Object-Oriented Programming: C++ روی سخت‌افزارهای مختلف از سیستم‌های نهفته تا ابر رایانه‌ها اجرا می‌شود.", "کاربرد عملی: از C++ برای نرم‌افزار سیستمی، بازی، موتورهای گرافیکی، تجهیزات صنعتی و برنامه‌های باکارایی بالا استفاده می‌شود."],
        "#include <iostream>\n\nclass Counter {\npublic:\n    void increment() { ++value; }\n    int get() const { return value; }\nprivate:\n    int value = 0;\n};\nint main() {\n    Counter c;\n    c.increment();\n    std::cout << c.get();\n}\n",
        "1",
        "هنگام مقایسهٔ C++ با زبان‌های دیگر به مدل حافظه و هزینهٔ انتزاع‌ها توجه کنید.",
        "cpp");

    add(15,
        "Generic Programming",
        "در این درس «Generic Programming» را بررسی می‌کنیم؛ C++ زبانی عمومی، چندسبکی و کارآمد با کنترل دقیق بر حافظه و منابع است.",
        ["Generic Programming: C++ توسط Bjarne Stroustrup از زبان C توسعه یافت و امکانات شیءگرایی و جنریک به آن افزوده شد.", "Generic Programming: C++ روی سخت‌افزارهای مختلف از سیستم‌های نهفته تا ابر رایانه‌ها اجرا می‌شود.", "کاربرد عملی: از C++ برای نرم‌افزار سیستمی، بازی، موتورهای گرافیکی، تجهیزات صنعتی و برنامه‌های باکارایی بالا استفاده می‌شود."],
        "#include <iostream>\n\ntemplate <typename T>\nT twice(T value) { return value + value; }\nint main() {\n    std::cout << twice(5) << ' ' << twice(2.5);\n}\n",
        "10 5",
        "هنگام مقایسهٔ C++ با زبان‌های دیگر به مدل حافظه و هزینهٔ انتزاع‌ها توجه کنید.",
        "cpp");

})();
