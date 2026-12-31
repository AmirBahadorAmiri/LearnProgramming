(function () {
    const add = cppGroup("37. Concurrency and Multithreading");

    add(1022,
        "Introduction to Concurrency",
        "در این درس «Introduction to Concurrency» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["Introduction to Concurrency: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "Introduction to Concurrency: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n\n#include <thread>\nint main() { std::thread t([]{ std::cout << \"concurrent\"; }); t.join(); }\n",
        "concurrent",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1023,
        "Concurrency vs Parallelism",
        "در این درس «Concurrency vs Parallelism» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["Concurrency vs Parallelism: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "Concurrency vs Parallelism: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Concurrency structures tasks; parallelism executes them simultaneously.\";\n}\n",
        "Concurrency structures tasks; parallelism executes them simultaneously.",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1024,
        "Processes and Threads",
        "در این درس «Processes and Threads» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["Processes and Threads: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "Processes and Threads: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <thread>\n\nint main() {\n    std::thread t([]{ std::cout << \"thread\"; });\n    t.join();\n}\n",
        "thread",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1025,
        "std::thread",
        "در این درس «std::thread» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["std::thread: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "std::thread: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <thread>\n\nint main() {\n    std::thread worker([]{ std::cout << \"worker\"; });\n    worker.join();\n}\n",
        "worker",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1026,
        "Creating Threads",
        "در این درس «Creating Threads» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["Creating Threads: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "Creating Threads: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <thread>\n\nint main() {\n    std::thread t([]{ std::cout << \"created\"; });\n    t.join();\n}\n",
        "created",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1027,
        "Joining Threads",
        "در این درس «Joining Threads» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["Joining Threads: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "Joining Threads: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <thread>\n\nint main() {\n    std::thread t([]{ std::cout << \"joined\"; });\n    t.join();\n    std::cout << std::boolalpha << !t.joinable();\n}\n",
        "joinedtrue",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1028,
        "Detaching Threads",
        "در این درس «Detaching Threads» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["Detaching Threads: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "Detaching Threads: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Detach only when the thread does not use local state.\";\n}\n",
        "Detach only when the thread does not use local state.",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1029,
        "Thread Arguments",
        "در این درس «Thread Arguments» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["Thread Arguments: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "Thread Arguments: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <thread>\n\nint main() {\n    auto add = [](int a, int b) { std::cout << a + b; };\n    std::thread t(add, 2, 3);\n    t.join();\n}\n",
        "5",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1030,
        "Thread IDs",
        "در این درس «Thread IDs» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["Thread IDs: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "Thread IDs: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <thread>\n\nint main() {\n    std::thread t([]{ });\n    std::cout << (t.get_id() != std::thread::id{});\n    t.join();\n}\n",
        "1",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1031,
        "Thread Local Storage",
        "در این درس «Thread Local Storage» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["Thread Local Storage: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "Thread Local Storage: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n\nint main() {\n    thread_local int value = 7;\n    std::cout << value;\n}\n",
        "7",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1032,
        "std::jthread",
        "در این درس «std::jthread» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["std::jthread: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "std::jthread: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <thread>\n\nint main() {\n    std::jthread t([]{ std::cout << \"jthread\"; });\n}\n",
        "jthread",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1033,
        "std::stop_token",
        "در این درس «std::stop_token» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["std::stop_token: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "std::stop_token: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <stop_token>\n\nint main() {\n    std::stop_source source;\n    std::stop_token token = source.get_token();\n    std::cout << token.stop_possible();\n}\n",
        "1",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1034,
        "std::stop_source",
        "در این درس «std::stop_source» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["std::stop_source: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "std::stop_source: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <stop_token>\n\nint main() {\n    std::stop_source source;\n    source.request_stop();\n    std::cout << source.stop_requested();\n}\n",
        "1",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1035,
        "std::mutex",
        "در این درس «std::mutex» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["std::mutex: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "std::mutex: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <mutex>\n\nint main() {\n    std::mutex m;\n    std::lock_guard<std::mutex> lock(m);\n    std::cout << \"locked\";\n}\n",
        "locked",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1036,
        "std::lock_guard",
        "در این درس «std::lock_guard» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["std::lock_guard: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "std::lock_guard: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <mutex>\n\nint main() {\n    std::mutex m;\n    { std::lock_guard<std::mutex> guard(m); std::cout << \"guard\"; }\n}\n",
        "guard",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1037,
        "std::unique_lock",
        "در این درس «std::unique_lock» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["std::unique_lock: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "std::unique_lock: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <mutex>\n\nint main() {\n    std::mutex m;\n    std::unique_lock<std::mutex> lock(m);\n    std::cout << lock.owns_lock();\n}\n",
        "1",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1038,
        "std::scoped_lock",
        "در این درس «std::scoped_lock» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["std::scoped_lock: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "std::scoped_lock: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <mutex>\n\nint main() {\n    std::mutex a, b;\n    std::scoped_lock lock(a, b);\n    std::cout << \"both locked\";\n}\n",
        "both locked",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1039,
        "std::shared_mutex",
        "در این درس «std::shared_mutex» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["std::shared_mutex: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "std::shared_mutex: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <shared_mutex>\n\nint main() {\n    std::shared_mutex m;\n    std::shared_lock<std::shared_mutex> lock(m);\n    std::cout << \"shared\";\n}\n",
        "shared",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1040,
        "std::shared_lock",
        "در این درس «std::shared_lock» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["std::shared_lock: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "std::shared_lock: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <shared_mutex>\n\nint main() {\n    std::shared_mutex m;\n    std::shared_lock<std::shared_mutex> lock(m);\n    std::cout << lock.owns_lock();\n}\n",
        "1",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1041,
        "std::condition_variable",
        "در این درس «std::condition_variable» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["std::condition_variable: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "std::condition_variable: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <mutex>\n#include <condition_variable>\n\nint main() {\n    std::mutex m;\n    std::condition_variable cv;\n    bool ready = true;\n    { std::unique_lock<std::mutex> lock(m); cv.wait(lock, [&]{ return ready; }); }\n    std::cout << \"ready\";\n}\n",
        "ready",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1042,
        "std::condition_variable_any",
        "در این درس «std::condition_variable_any» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["std::condition_variable_any: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "std::condition_variable_any: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <mutex>\n#include <condition_variable>\n#include <chrono>\n\nint main() {\n    std::mutex m;\n    std::condition_variable_any cv;\n    std::unique_lock<std::mutex> lock(m);\n    std::cout << (cv.wait_for(lock, std::chrono::milliseconds(1), []{ return true; }));\n}\n",
        "1",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1043,
        "std::future",
        "در این درس «std::future» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["std::future: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "std::future: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <future>\n\nint main() {\n    std::promise<int> promise;\n    std::future<int> future = promise.get_future();\n    promise.set_value(5);\n    std::cout << future.get();\n}\n",
        "5",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1044,
        "std::promise",
        "در این درس «std::promise» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["std::promise: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "std::promise: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <future>\n\nint main() {\n    std::promise<int> promise;\n    promise.set_value(9);\n    std::cout << promise.get_future().get();\n}\n",
        "9",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1045,
        "std::packaged_task",
        "در این درس «std::packaged_task» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["std::packaged_task: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "std::packaged_task: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <future>\n\nint main() {\n    std::packaged_task<int()> task([]{ return 6; });\n    auto future = task.get_future();\n    task();\n    std::cout << future.get();\n}\n",
        "6",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1046,
        "std::async",
        "در این درس «std::async» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["std::async: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "std::async: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <future>\n\nint main() {\n    auto future = std::async(std::launch::async, []{ return 8; });\n    std::cout << future.get();\n}\n",
        "8",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1047,
        "Atomic Types",
        "در این درس «Atomic Types» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["Atomic Types: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "Atomic Types: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <atomic>\n\nint main() {\n    std::atomic<int> value{0};\n    value.fetch_add(1);\n    std::cout << value.load();\n}\n",
        "1",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1048,
        "std::atomic",
        "در این درس «std::atomic» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["std::atomic: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "std::atomic: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <atomic>\n\nint main() {\n    std::atomic<int> count{5};\n    count.store(9);\n    std::cout << count.load();\n}\n",
        "9",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1049,
        "Atomic Operations",
        "در این درس «Atomic Operations» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["Atomic Operations: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "Atomic Operations: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <atomic>\n\nint main() {\n    std::atomic<int> value{3};\n    int old = value.exchange(7);\n    std::cout << old << \" \" << value.load();\n}\n",
        "3 7",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1050,
        "Memory Ordering",
        "در این درس «Memory Ordering» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["Memory Ordering: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "Memory Ordering: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <atomic>\n\nint main() {\n    std::atomic<int> value{0};\n    value.store(4, std::memory_order_relaxed);\n    std::cout << value.load(std::memory_order_relaxed);\n}\n",
        "4",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1051,
        "Data Races",
        "در این درس «Data Races» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["Data Races: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "Data Races: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Protect shared mutable data with atomics or locks.\";\n}\n",
        "Protect shared mutable data with atomics or locks.",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1052,
        "Race Conditions",
        "در این درس «Race Conditions» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["Race Conditions: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "Race Conditions: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <atomic>\n\nint main() {\n    std::atomic<int> counter{0};\n    counter++;\n    std::cout << counter.load();\n}\n",
        "1",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1053,
        "Deadlocks",
        "در این درس «Deadlocks» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["Deadlocks: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "Deadlocks: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <mutex>\n\nint main() {\n    std::mutex a, b;\n    std::scoped_lock lock(a, b);\n    std::cout << \"ordered locking avoids deadlock\";\n}\n",
        "ordered locking avoids deadlock",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1054,
        "Livelocks",
        "در این درس «Livelocks» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["Livelocks: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "Livelocks: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Backoff and fair acquisition reduce livelock.\";\n}\n",
        "Backoff and fair acquisition reduce livelock.",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1055,
        "Lock-Free Programming",
        "در این درس «Lock-Free Programming» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["Lock-Free Programming: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "Lock-Free Programming: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <atomic>\n\nint main() {\n    std::atomic<int> value{1};\n    value.fetch_add(1);\n    std::cout << value.load();\n}\n",
        "2",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1056,
        "Semaphores",
        "در این درس «Semaphores» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["Semaphores: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "Semaphores: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <semaphore>\n\nint main() {\n    std::counting_semaphore<2> sem(2);\n    sem.acquire();\n    std::cout << sem.try_acquire();\n    sem.release();\n}\n",
        "1",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1057,
        "Latches",
        "در این درس «Latches» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["Latches: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "Latches: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <latch>\n\nint main() {\n    std::latch latch(1);\n    latch.count_down();\n    std::cout << latch.try_wait();\n}\n",
        "1",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1058,
        "Barriers",
        "در این درس «Barriers» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["Barriers: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "Barriers: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <barrier>\n\nint main() {\n    std::barrier barrier(1);\n    barrier.arrive_and_wait();\n    std::cout << \"barrier passed\";\n}\n",
        "barrier passed",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1059,
        "Synchronization Best Practices",
        "در این درس «Synchronization Best Practices» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["Synchronization Best Practices: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "Synchronization Best Practices: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Keep critical sections small and lock in a consistent order.\";\n}\n",
        "Keep critical sections small and lock in a consistent order.",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

    add(1060,
        "Thread Safety",
        "در این درس «Thread Safety» را بررسی می‌کنیم؛ همروندی و چندرشته‌ای اجرای هم‌زمان کارها را ممکن می‌کند و نیازمند مدیریت دقیق دادهٔ مشترک است.",
        ["Thread Safety: thread، jthread، mutex، locks، condition_variable و future ابزارهای اصلی هستند.", "Thread Safety: atomic، memory order، semaphore، latch و barrier همگام‌سازی سطح پایین‌تر را فراهم می‌کنند.", "کاربرد عملی: دادهٔ مشترک را با mutex یا atomic محافظت کنید و از deadlock پرهیز نمایید."],
        "#include <iostream>\n#include <mutex>\n\nint main() {\n    std::mutex m;\n    { std::lock_guard<std::mutex> lock(m); std::cout << \"thread safe\"; }\n}\n",
        "thread safe",
        "همیشه چرخهٔ عمر thread را مدیریت کنید و از detach بدون برنامه پرهیز کنید.",
        "cpp");

})();
