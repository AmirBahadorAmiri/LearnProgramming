(function () {
    const add = cppGroup("38. Coroutines and Asynchronous Programming");

    add(1061,
        "Introduction to Coroutines",
        "در این درس «Introduction to Coroutines» را بررسی می‌کنیم؛ کوروتین‌های C++20 توابعی هستند که می‌توانند اجرای خود را تعلیق و از سر بگیرند.",
        ["Introduction to Coroutines: co_await، co_yield و co_return سازوکارهای اصلی کوروتین هستند.", "Introduction to Coroutines: promise type، coroutine handle و awaiter جزئیات اجرای کوروتین را کنترل می‌کنند.", "کاربرد عملی: برای ژنراتورها و کارهای async از کوروتین‌ها و کتابخانه‌های آماده استفاده کنید."],
        "#include <coroutine>\n#include <iostream>\n\nstruct Generator {\n    struct promise_type {\n        int current = 0;\n        Generator get_return_object() {\n            return Generator{std::coroutine_handle<promise_type>::from_promise(*this)};\n        }\n        std::suspend_always initial_suspend() { return {}; }\n        std::suspend_always final_suspend() noexcept { return {}; }\n        std::suspend_always yield_value(int value) { current = value; return {}; }\n        void return_void() {}\n        void unhandled_exception() {}\n    };\n    std::coroutine_handle<promise_type> handle;\n    explicit Generator(std::coroutine_handle<promise_type> h) : handle(h) {}\n    ~Generator() { if (handle) handle.destroy(); }\n    bool next() {\n        if (!handle || handle.done()) return false;\n        handle.resume();\n        return !handle.done();\n    }\n    int value() const { return handle.promise().current; }\n};\n\nGenerator sequence() {\n    for (int i = 1; i <= 3; ++i) co_yield i;\n}\n\nint main() {\n    Generator g = sequence();\n    while (g.next()) std::cout << g.value();\n}\n",
        "123",
        "مدیریت عمر و لغو کوروتین‌ها را با دقت طراحی کنید.",
        "cpp");

    add(1062,
        "Coroutines in C++20",
        "در این درس «Coroutines in C++20» را بررسی می‌کنیم؛ کوروتین‌های C++20 توابعی هستند که می‌توانند اجرای خود را تعلیق و از سر بگیرند.",
        ["Coroutines in C++20: co_await، co_yield و co_return سازوکارهای اصلی کوروتین هستند.", "Coroutines in C++20: promise type، coroutine handle و awaiter جزئیات اجرای کوروتین را کنترل می‌کنند.", "کاربرد عملی: برای ژنراتورها و کارهای async از کوروتین‌ها و کتابخانه‌های آماده استفاده کنید."],
        "#include <coroutine>\n#include <iostream>\n\nstruct Task {\n    struct promise_type {\n        Task get_return_object() { return {}; }\n        std::suspend_never initial_suspend() { return {}; }\n        std::suspend_never final_suspend() noexcept { return {}; }\n        void return_void() {}\n        void unhandled_exception() {}\n    };\n};\n\nTask work() {\n    // C++20 coroutine keywords\n    co_return;\n}\n\nint main() {\n    work();\n    std::cout << \"done\";\n}\n",
        "done",
        "مدیریت عمر و لغو کوروتین‌ها را با دقت طراحی کنید.",
        "cpp");

    add(1063,
        "Coroutine Functions",
        "در این درس «Coroutine Functions» را بررسی می‌کنیم؛ کوروتین‌های C++20 توابعی هستند که می‌توانند اجرای خود را تعلیق و از سر بگیرند.",
        ["Coroutine Functions: co_await، co_yield و co_return سازوکارهای اصلی کوروتین هستند.", "Coroutine Functions: promise type، coroutine handle و awaiter جزئیات اجرای کوروتین را کنترل می‌کنند.", "کاربرد عملی: برای ژنراتورها و کارهای async از کوروتین‌ها و کتابخانه‌های آماده استفاده کنید."],
        "#include <coroutine>\n#include <iostream>\n\nstruct Task {\n    struct promise_type {\n        Task get_return_object() { return {}; }\n        std::suspend_never initial_suspend() { return {}; }\n        std::suspend_never final_suspend() noexcept { return {}; }\n        void return_void() {}\n        void unhandled_exception() {}\n    };\n};\n\nTask work() {\n    // a function containing co_return is a coroutine\n    co_await std::suspend_never{};\n    co_return;\n}\n\nint main() {\n    work();\n    std::cout << \"ran\";\n}\n",
        "ran",
        "مدیریت عمر و لغو کوروتین‌ها را با دقت طراحی کنید.",
        "cpp");

    add(1064,
        "co_await",
        "در این درس «co_await» را بررسی می‌کنیم؛ کوروتین‌های C++20 توابعی هستند که می‌توانند اجرای خود را تعلیق و از سر بگیرند.",
        ["co_await: co_await، co_yield و co_return سازوکارهای اصلی کوروتین هستند.", "co_await: promise type، coroutine handle و awaiter جزئیات اجرای کوروتین را کنترل می‌کنند.", "کاربرد عملی: برای ژنراتورها و کارهای async از کوروتین‌ها و کتابخانه‌های آماده استفاده کنید."],
        "#include <coroutine>\n#include <iostream>\n\nstruct Task {\n    struct promise_type {\n        Task get_return_object() { return {}; }\n        std::suspend_never initial_suspend() { return {}; }\n        std::suspend_never final_suspend() noexcept { return {}; }\n        void return_void() {}\n        void unhandled_exception() {}\n    };\n};\n\nTask work() {\n    // co_await suspends until the awaiter is ready\n    co_await std::suspend_never{};\n    co_return;\n}\n\nint main() {\n    work();\n    std::cout << \"awaited\";\n}\n",
        "awaited",
        "مدیریت عمر و لغو کوروتین‌ها را با دقت طراحی کنید.",
        "cpp");

    add(1065,
        "co_yield",
        "در این درس «co_yield» را بررسی می‌کنیم؛ کوروتین‌های C++20 توابعی هستند که می‌توانند اجرای خود را تعلیق و از سر بگیرند.",
        ["co_yield: co_await، co_yield و co_return سازوکارهای اصلی کوروتین هستند.", "co_yield: promise type، coroutine handle و awaiter جزئیات اجرای کوروتین را کنترل می‌کنند.", "کاربرد عملی: برای ژنراتورها و کارهای async از کوروتین‌ها و کتابخانه‌های آماده استفاده کنید."],
        "#include <coroutine>\n#include <iostream>\n\nstruct Generator {\n    struct promise_type {\n        int current = 0;\n        Generator get_return_object() {\n            return Generator{std::coroutine_handle<promise_type>::from_promise(*this)};\n        }\n        std::suspend_always initial_suspend() { return {}; }\n        std::suspend_always final_suspend() noexcept { return {}; }\n        std::suspend_always yield_value(int value) { current = value; return {}; }\n        void return_void() {}\n        void unhandled_exception() {}\n    };\n    std::coroutine_handle<promise_type> handle;\n    explicit Generator(std::coroutine_handle<promise_type> h) : handle(h) {}\n    ~Generator() { if (handle) handle.destroy(); }\n    bool next() {\n        if (!handle || handle.done()) return false;\n        handle.resume();\n        return !handle.done();\n    }\n    int value() const { return handle.promise().current; }\n};\n\nGenerator sequence() {\n    co_yield 4;\n    co_yield 2;\n}\n\nint main() {\n    Generator g = sequence();\n    while (g.next()) std::cout << g.value();\n}\n",
        "42",
        "مدیریت عمر و لغو کوروتین‌ها را با دقت طراحی کنید.",
        "cpp");

    add(1066,
        "co_return",
        "در این درس «co_return» را بررسی می‌کنیم؛ کوروتین‌های C++20 توابعی هستند که می‌توانند اجرای خود را تعلیق و از سر بگیرند.",
        ["co_return: co_await، co_yield و co_return سازوکارهای اصلی کوروتین هستند.", "co_return: promise type، coroutine handle و awaiter جزئیات اجرای کوروتین را کنترل می‌کنند.", "کاربرد عملی: برای ژنراتورها و کارهای async از کوروتین‌ها و کتابخانه‌های آماده استفاده کنید."],
        "#include <coroutine>\n#include <iostream>\n\nstruct Task {\n    struct promise_type {\n        Task get_return_object() { return {}; }\n        std::suspend_never initial_suspend() { return {}; }\n        std::suspend_never final_suspend() noexcept { return {}; }\n        void return_void() {}\n        void unhandled_exception() {}\n    };\n};\n\nTask work() {\n    // co_return finishes the coroutine\n    co_return;\n}\n\nint main() {\n    work();\n    std::cout << \"finished\";\n}\n",
        "finished",
        "مدیریت عمر و لغو کوروتین‌ها را با دقت طراحی کنید.",
        "cpp");

    add(1067,
        "Coroutine Traits",
        "در این درس «Coroutine Traits» را بررسی می‌کنیم؛ کوروتین‌های C++20 توابعی هستند که می‌توانند اجرای خود را تعلیق و از سر بگیرند.",
        ["Coroutine Traits: co_await، co_yield و co_return سازوکارهای اصلی کوروتین هستند.", "Coroutine Traits: promise type، coroutine handle و awaiter جزئیات اجرای کوروتین را کنترل می‌کنند.", "کاربرد عملی: برای ژنراتورها و کارهای async از کوروتین‌ها و کتابخانه‌های آماده استفاده کنید."],
        "#include <coroutine>\n#include <iostream>\n\nint main() {\n    std::cout << \"std::coroutine_traits deduces promise_type from the coroutine signature.\";\n}\n",
        "std::coroutine_traits deduces promise_type from the coroutine signature.",
        "مدیریت عمر و لغو کوروتین‌ها را با دقت طراحی کنید.",
        "cpp");

    add(1068,
        "Promise Types",
        "در این درس «Promise Types» را بررسی می‌کنیم؛ کوروتین‌های C++20 توابعی هستند که می‌توانند اجرای خود را تعلیق و از سر بگیرند.",
        ["Promise Types: co_await، co_yield و co_return سازوکارهای اصلی کوروتین هستند.", "Promise Types: promise type، coroutine handle و awaiter جزئیات اجرای کوروتین را کنترل می‌کنند.", "کاربرد عملی: برای ژنراتورها و کارهای async از کوروتین‌ها و کتابخانه‌های آماده استفاده کنید."],
        "#include <coroutine>\n#include <iostream>\n\nstruct Task {\n    struct promise_type {\n        Task get_return_object() { return {}; }\n        std::suspend_never initial_suspend() { return {}; }\n        std::suspend_never final_suspend() noexcept { return {}; }\n        void return_void() {}\n        void unhandled_exception() {}\n    };\n};\n\nTask work() {\n    // promise_type controls coroutine state\n    co_return;\n}\n\nint main() {\n    work();\n    std::cout << \"promise\";\n}\n",
        "promise",
        "مدیریت عمر و لغو کوروتین‌ها را با دقت طراحی کنید.",
        "cpp");

    add(1069,
        "Coroutine Handles",
        "در این درس «Coroutine Handles» را بررسی می‌کنیم؛ کوروتین‌های C++20 توابعی هستند که می‌توانند اجرای خود را تعلیق و از سر بگیرند.",
        ["Coroutine Handles: co_await، co_yield و co_return سازوکارهای اصلی کوروتین هستند.", "Coroutine Handles: promise type، coroutine handle و awaiter جزئیات اجرای کوروتین را کنترل می‌کنند.", "کاربرد عملی: برای ژنراتورها و کارهای async از کوروتین‌ها و کتابخانه‌های آماده استفاده کنید."],
        "#include <coroutine>\n#include <iostream>\n\nint main() {\n    std::cout << \"std::coroutine_handle refers to a suspended coroutine frame.\";\n}\n",
        "std::coroutine_handle refers to a suspended coroutine frame.",
        "مدیریت عمر و لغو کوروتین‌ها را با دقت طراحی کنید.",
        "cpp");

    add(1070,
        "Coroutine States",
        "در این درس «Coroutine States» را بررسی می‌کنیم؛ کوروتین‌های C++20 توابعی هستند که می‌توانند اجرای خود را تعلیق و از سر بگیرند.",
        ["Coroutine States: co_await، co_yield و co_return سازوکارهای اصلی کوروتین هستند.", "Coroutine States: promise type، coroutine handle و awaiter جزئیات اجرای کوروتین را کنترل می‌کنند.", "کاربرد عملی: برای ژنراتورها و کارهای async از کوروتین‌ها و کتابخانه‌های آماده استفاده کنید."],
        "#include <coroutine>\n#include <iostream>\n\nstruct Task {\n    struct promise_type {\n        Task get_return_object() { return {}; }\n        std::suspend_never initial_suspend() { return {}; }\n        std::suspend_never final_suspend() noexcept { return {}; }\n        void return_void() {}\n        void unhandled_exception() {}\n    };\n};\n\nTask work() {\n    // coroutine state includes parameters and locals\n    co_return;\n}\n\nint main() {\n    work();\n    std::cout << \"state\";\n}\n",
        "state",
        "مدیریت عمر و لغو کوروتین‌ها را با دقت طراحی کنید.",
        "cpp");

    add(1071,
        "Suspend and Resume",
        "در این درس «Suspend and Resume» را بررسی می‌کنیم؛ کوروتین‌های C++20 توابعی هستند که می‌توانند اجرای خود را تعلیق و از سر بگیرند.",
        ["Suspend and Resume: co_await، co_yield و co_return سازوکارهای اصلی کوروتین هستند.", "Suspend and Resume: promise type، coroutine handle و awaiter جزئیات اجرای کوروتین را کنترل می‌کنند.", "کاربرد عملی: برای ژنراتورها و کارهای async از کوروتین‌ها و کتابخانه‌های آماده استفاده کنید."],
        "#include <coroutine>\n#include <iostream>\n\nstruct Task {\n    struct promise_type {\n        Task get_return_object() { return {}; }\n        std::suspend_never initial_suspend() { return {}; }\n        std::suspend_never final_suspend() noexcept { return {}; }\n        void return_void() {}\n        void unhandled_exception() {}\n    };\n};\n\nTask work() {\n    // suspend_never resumes immediately\n    co_await std::suspend_never{};\n    co_return;\n}\n\nint main() {\n    work();\n    std::cout << \"resumed\";\n}\n",
        "resumed",
        "مدیریت عمر و لغو کوروتین‌ها را با دقت طراحی کنید.",
        "cpp");

    add(1072,
        "Generators",
        "در این درس «Generators» را بررسی می‌کنیم؛ کوروتین‌های C++20 توابعی هستند که می‌توانند اجرای خود را تعلیق و از سر بگیرند.",
        ["Generators: co_await، co_yield و co_return سازوکارهای اصلی کوروتین هستند.", "Generators: promise type، coroutine handle و awaiter جزئیات اجرای کوروتین را کنترل می‌کنند.", "کاربرد عملی: برای ژنراتورها و کارهای async از کوروتین‌ها و کتابخانه‌های آماده استفاده کنید."],
        "#include <coroutine>\n#include <iostream>\n\nstruct Generator {\n    struct promise_type {\n        int current = 0;\n        Generator get_return_object() {\n            return Generator{std::coroutine_handle<promise_type>::from_promise(*this)};\n        }\n        std::suspend_always initial_suspend() { return {}; }\n        std::suspend_always final_suspend() noexcept { return {}; }\n        std::suspend_always yield_value(int value) { current = value; return {}; }\n        void return_void() {}\n        void unhandled_exception() {}\n    };\n    std::coroutine_handle<promise_type> handle;\n    explicit Generator(std::coroutine_handle<promise_type> h) : handle(h) {}\n    ~Generator() { if (handle) handle.destroy(); }\n    bool next() {\n        if (!handle || handle.done()) return false;\n        handle.resume();\n        return !handle.done();\n    }\n    int value() const { return handle.promise().current; }\n};\n\nGenerator sequence() {\n    for (int i = 1; i <= 4; ++i) co_yield i;\n}\n\nint main() {\n    Generator g = sequence();\n    while (g.next()) std::cout << g.value();\n}\n",
        "1234",
        "مدیریت عمر و لغو کوروتین‌ها را با دقت طراحی کنید.",
        "cpp");

    add(1073,
        "Asynchronous Tasks",
        "در این درس «Asynchronous Tasks» را بررسی می‌کنیم؛ کوروتین‌های C++20 توابعی هستند که می‌توانند اجرای خود را تعلیق و از سر بگیرند.",
        ["Asynchronous Tasks: co_await، co_yield و co_return سازوکارهای اصلی کوروتین هستند.", "Asynchronous Tasks: promise type، coroutine handle و awaiter جزئیات اجرای کوروتین را کنترل می‌کنند.", "کاربرد عملی: برای ژنراتورها و کارهای async از کوروتین‌ها و کتابخانه‌های آماده استفاده کنید."],
        "#include <coroutine>\n#include <iostream>\n\nstruct Task {\n    struct promise_type {\n        Task get_return_object() { return {}; }\n        std::suspend_never initial_suspend() { return {}; }\n        std::suspend_never final_suspend() noexcept { return {}; }\n        void return_void() {}\n        void unhandled_exception() {}\n    };\n};\n\nTask work() {\n    // an async task runs and completes\n    co_await std::suspend_never{};\n    co_return;\n}\n\nint main() {\n    work();\n    std::cout << \"task done\";\n}\n",
        "task done",
        "مدیریت عمر و لغو کوروتین‌ها را با دقت طراحی کنید.",
        "cpp");

    add(1074,
        "Awaitable Types",
        "در این درس «Awaitable Types» را بررسی می‌کنیم؛ کوروتین‌های C++20 توابعی هستند که می‌توانند اجرای خود را تعلیق و از سر بگیرند.",
        ["Awaitable Types: co_await، co_yield و co_return سازوکارهای اصلی کوروتین هستند.", "Awaitable Types: promise type، coroutine handle و awaiter جزئیات اجرای کوروتین را کنترل می‌کنند.", "کاربرد عملی: برای ژنراتورها و کارهای async از کوروتین‌ها و کتابخانه‌های آماده استفاده کنید."],
        "#include <coroutine>\n#include <iostream>\n\nstruct Task {\n    struct promise_type {\n        Task get_return_object() { return {}; }\n        std::suspend_never initial_suspend() { return {}; }\n        std::suspend_never final_suspend() noexcept { return {}; }\n        void return_void() {}\n        void unhandled_exception() {}\n    };\n};\n\nTask work() {\n    // std::suspend_never is an awaitable\n    co_await std::suspend_never{};\n    co_return;\n}\n\nint main() {\n    work();\n    std::cout << \"awaitable\";\n}\n",
        "awaitable",
        "مدیریت عمر و لغو کوروتین‌ها را با دقت طراحی کنید.",
        "cpp");

    add(1075,
        "Awaiters",
        "در این درس «Awaiters» را بررسی می‌کنیم؛ کوروتین‌های C++20 توابعی هستند که می‌توانند اجرای خود را تعلیق و از سر بگیرند.",
        ["Awaiters: co_await، co_yield و co_return سازوکارهای اصلی کوروتین هستند.", "Awaiters: promise type، coroutine handle و awaiter جزئیات اجرای کوروتین را کنترل می‌کنند.", "کاربرد عملی: برای ژنراتورها و کارهای async از کوروتین‌ها و کتابخانه‌های آماده استفاده کنید."],
        "#include <coroutine>\n#include <iostream>\n\nstruct Task {\n    struct promise_type {\n        Task get_return_object() { return {}; }\n        std::suspend_never initial_suspend() { return {}; }\n        std::suspend_never final_suspend() noexcept { return {}; }\n        void return_void() {}\n        void unhandled_exception() {}\n    };\n};\n\nTask work() {\n    // await_suspend and await_resume customize suspension\n    co_await std::suspend_never{};\n    co_return;\n}\n\nint main() {\n    work();\n    std::cout << \"awaiter\";\n}\n",
        "awaiter",
        "مدیریت عمر و لغو کوروتین‌ها را با دقت طراحی کنید.",
        "cpp");

    add(1076,
        "Coroutine Cancellation",
        "در این درس «Coroutine Cancellation» را بررسی می‌کنیم؛ کوروتین‌های C++20 توابعی هستند که می‌توانند اجرای خود را تعلیق و از سر بگیرند.",
        ["Coroutine Cancellation: co_await، co_yield و co_return سازوکارهای اصلی کوروتین هستند.", "Coroutine Cancellation: promise type، coroutine handle و awaiter جزئیات اجرای کوروتین را کنترل می‌کنند.", "کاربرد عملی: برای ژنراتورها و کارهای async از کوروتین‌ها و کتابخانه‌های آماده استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Cancellation is supported by library types or stop tokens.\";\n}\n",
        "Cancellation is supported by library types or stop tokens.",
        "مدیریت عمر و لغو کوروتین‌ها را با دقت طراحی کنید.",
        "cpp");

    add(1077,
        "Coroutine Memory Management",
        "در این درس «Coroutine Memory Management» را بررسی می‌کنیم؛ کوروتین‌های C++20 توابعی هستند که می‌توانند اجرای خود را تعلیق و از سر بگیرند.",
        ["Coroutine Memory Management: co_await، co_yield و co_return سازوکارهای اصلی کوروتین هستند.", "Coroutine Memory Management: promise type، coroutine handle و awaiter جزئیات اجرای کوروتین را کنترل می‌کنند.", "کاربرد عملی: برای ژنراتورها و کارهای async از کوروتین‌ها و کتابخانه‌های آماده استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Coroutine frames are allocated and managed by the compiler and library.\";\n}\n",
        "Coroutine frames are allocated and managed by the compiler and library.",
        "مدیریت عمر و لغو کوروتین‌ها را با دقت طراحی کنید.",
        "cpp");

    add(1078,
        "Coroutine Libraries",
        "در این درس «Coroutine Libraries» را بررسی می‌کنیم؛ کوروتین‌های C++20 توابعی هستند که می‌توانند اجرای خود را تعلیق و از سر بگیرند.",
        ["Coroutine Libraries: co_await، co_yield و co_return سازوکارهای اصلی کوروتین هستند.", "Coroutine Libraries: promise type، coroutine handle و awaiter جزئیات اجرای کوروتین را کنترل می‌کنند.", "کاربرد عملی: برای ژنراتورها و کارهای async از کوروتین‌ها و کتابخانه‌های آماده استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Libraries such as cppcoro and Boost.Asio provide coroutine abstractions.\";\n}\n",
        "Libraries such as cppcoro and Boost.Asio provide coroutine abstractions.",
        "مدیریت عمر و لغو کوروتین‌ها را با دقت طراحی کنید.",
        "cpp");

    add(1079,
        "Coroutines vs Threads",
        "در این درس «Coroutines vs Threads» را بررسی می‌کنیم؛ کوروتین‌های C++20 توابعی هستند که می‌توانند اجرای خود را تعلیق و از سر بگیرند.",
        ["Coroutines vs Threads: co_await، co_yield و co_return سازوکارهای اصلی کوروتین هستند.", "Coroutines vs Threads: promise type، coroutine handle و awaiter جزئیات اجرای کوروتین را کنترل می‌کنند.", "کاربرد عملی: برای ژنراتورها و کارهای async از کوروتین‌ها و کتابخانه‌های آماده استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Coroutines are cooperative and lightweight; threads are OS-scheduled.\";\n}\n",
        "Coroutines are cooperative and lightweight; threads are OS-scheduled.",
        "مدیریت عمر و لغو کوروتین‌ها را با دقت طراحی کنید.",
        "cpp");

    add(1080,
        "Coroutines Best Practices",
        "در این درس «Coroutines Best Practices» را بررسی می‌کنیم؛ کوروتین‌های C++20 توابعی هستند که می‌توانند اجرای خود را تعلیق و از سر بگیرند.",
        ["Coroutines Best Practices: co_await، co_yield و co_return سازوکارهای اصلی کوروتین هستند.", "Coroutines Best Practices: promise type، coroutine handle و awaiter جزئیات اجرای کوروتین را کنترل می‌کنند.", "کاربرد عملی: برای ژنراتورها و کارهای async از کوروتین‌ها و کتابخانه‌های آماده استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Keep coroutine lifetimes explicit and avoid suspending with dangling references.\";\n}\n",
        "Keep coroutine lifetimes explicit and avoid suspending with dangling references.",
        "مدیریت عمر و لغو کوروتین‌ها را با دقت طراحی کنید.",
        "cpp");

})();
