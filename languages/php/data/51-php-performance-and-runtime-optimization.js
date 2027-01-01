(function () {
    const add = phpGroup("51. PHP Performance and Runtime Optimization");

    add(1261,
        "PHP Runtime Architecture",
        "این درس به موضوع «PHP Runtime Architecture» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["PHP Runtime Architecture: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "PHP Runtime Architecture: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1261: PHP Runtime Architecture\necho 'Request -> Zend Engine -> Opcodes -> Execute';",
        "خروجی نمونه:\nRequest -> Zend Engine -> Opcodes -> Execute\nنکته: نمونهٔ درس «PHP Runtime Architecture» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1262,
        "PHP Lifecycle",
        "این درس به موضوع «PHP Lifecycle» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["PHP Lifecycle: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "PHP Lifecycle: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1262: PHP Lifecycle\n$stages = ['Module init', 'Request init', 'Execute script', 'Request shutdown', 'Module shutdown'];\necho implode(' -> ', $stages);",
        "خروجی نمونه:\nModule init -> Request init -> Execute script -> Request shutdown -> Module shutdown\nنکته: نمونهٔ درس «PHP Lifecycle» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1263,
        "PHP Execution Model",
        "این درس به موضوع «PHP Execution Model» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["PHP Execution Model: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "PHP Execution Model: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1263: PHP Execution Model\necho php_sapi_name() . ' executes each request independently';",
        "خروجی نمونه:\ncli executes each request independently\nنکته: نمونهٔ درس «PHP Execution Model» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1264,
        "Zend Engine",
        "این درس به موضوع «Zend Engine» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["Zend Engine: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "Zend Engine: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1264: Zend Engine\necho 'Zend Engine compiles and executes PHP scripts';",
        "خروجی نمونه:\nZend Engine compiles and executes PHP scripts\nنکته: نمونهٔ درس «Zend Engine» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1265,
        "PHP Opcodes",
        "این درس به موضوع «PHP Opcodes» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["PHP Opcodes: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "PHP Opcodes: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1265: PHP Opcodes\necho function_exists('opcache_get_status') ? 'OPcache API available for compiled opcodes' : 'OPcache API missing';",
        "خروجی نمونه:\nOPcache API available for compiled opcodes\nنکته: نمونهٔ درس «PHP Opcodes» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1266,
        "OPcache",
        "این درس به موضوع «OPcache» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["OPcache: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "OPcache: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "opcache.enable = 1\nopcache.memory_consumption = 128\nopcache.max_accelerated_files = 10000\n; PHP lesson 1266: OPcache",
        "خروجی نمونه:\nتنظیمات رایج OPcache برای کش بایت‌کد.\nنکته: نمونهٔ درس «OPcache» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "ini");

    add(1267,
        "JIT Compilation",
        "این درس به موضوع «JIT Compilation» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["JIT Compilation: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "JIT Compilation: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "opcache.jit_buffer_size = 64M\nopcache.jit = tracing\n; PHP lesson 1267: JIT Compilation",
        "خروجی نمونه:\nفعال‌سازی JIT در OPcache.\nنکته: نمونهٔ درس «JIT Compilation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "ini");

    add(1268,
        "Memory Management",
        "این درس به موضوع «Memory Management» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["Memory Management: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "Memory Management: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1268: Memory Management\n$before = memory_get_usage();\n$data = range(1, 1000);\necho memory_get_usage() > $before ? 'Memory usage increased for array' : 'No increase';\nunset($data);",
        "خروجی نمونه:\nMemory usage increased for array\nنکته: نمونهٔ درس «Memory Management» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1269,
        "Reference Counting",
        "این درس به موضوع «Reference Counting» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["Reference Counting: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "Reference Counting: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1269: Reference Counting\n$a = 'PHP';\n$b = $a;\necho $a . ' / ' . $b;",
        "خروجی نمونه:\nPHP / PHP\nنکته: نمونهٔ درس «Reference Counting» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1270,
        "Garbage Collection",
        "این درس به موضوع «Garbage Collection» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["Garbage Collection: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "Garbage Collection: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1270: Garbage Collection\n$a = new stdClass(); $a->self = $a;\nunset($a);\necho gc_collect_cycles() >= 0 ? 'Garbage collection ran' : 'Failed';",
        "خروجی نمونه:\nGarbage collection ran\nنکته: نمونهٔ درس «Garbage Collection» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1271,
        "Memory Leaks",
        "این درس به موضوع «Memory Leaks» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["Memory Leaks: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "Memory Leaks: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1271: Memory Leaks\n$items = [];\nfor ($i = 0; $i < 100; $i++) { $items[] = str_repeat('x', 100); }\necho count($items) . ' items allocated';\nunset($items);",
        "خروجی نمونه:\n100 items allocated\nنکته: نمونهٔ درس «Memory Leaks» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1272,
        "Memory Usage Analysis",
        "این درس به موضوع «Memory Usage Analysis» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["Memory Usage Analysis: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "Memory Usage Analysis: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1272: Memory Usage Analysis\n$used = memory_get_usage(true);\necho $used > 0 ? 'Memory usage can be read with memory_get_usage()' : 'Unknown';",
        "خروجی نمونه:\nMemory usage can be read with memory_get_usage()\nنکته: نمونهٔ درس «Memory Usage Analysis» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1273,
        "Performance Profiling",
        "این درس به موضوع «Performance Profiling» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["Performance Profiling: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "Performance Profiling: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1273: Performance Profiling\n$start = microtime(true);\nusleep(1000);\n$elapsed = microtime(true) - $start;\necho $elapsed > 0 ? 'Profiled elapsed time' : 'Zero';",
        "خروجی نمونه:\nProfiled elapsed time\nنکته: نمونهٔ درس «Performance Profiling» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1274,
        "Benchmarking",
        "این درس به موضوع «Benchmarking» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["Benchmarking: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "Benchmarking: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1274: Benchmarking\n$start = hrtime(true);\n$sum = 0;\nfor ($i = 0; $i < 10000; $i++) { $sum += $i; }\n$ms = (hrtime(true) - $start) / 1e6;\necho $sum === 49995000 ? 'Benchmark result correct' : 'Wrong';",
        "خروجی نمونه:\nBenchmark result correct\nنکته: نمونهٔ درس «Benchmarking» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1275,
        "Database Query Optimization",
        "این درس به موضوع «Database Query Optimization» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["Database Query Optimization: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "Database Query Optimization: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1275: Database Query Optimization\n$pdo = new PDO('sqlite::memory:');\n$pdo->exec('CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT)');\n$pdo->exec('CREATE INDEX idx_email ON users (email)');\n$pdo->exec(\"INSERT INTO users (email) VALUES ('a@example.com')\");\necho $pdo->query(\"SELECT email FROM users WHERE email = 'a@example.com'\")->fetchColumn();",
        "خروجی نمونه:\na@example.com\nنکته: نمونهٔ درس «Database Query Optimization» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1276,
        "Efficient Array Processing",
        "این درس به موضوع «Efficient Array Processing» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["Efficient Array Processing: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "Efficient Array Processing: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1276: Efficient Array Processing\n$numbers = range(1, 100000);\necho array_sum($numbers);",
        "خروجی نمونه:\n5000050000\nنکته: نمونهٔ درس «Efficient Array Processing» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1277,
        "Efficient String Processing",
        "این درس به موضوع «Efficient String Processing» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["Efficient String Processing: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "Efficient String Processing: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1277: Efficient String Processing\n$parts = [];\nfor ($i = 0; $i < 5; $i++) { $parts[] = 'PHP'; }\necho implode(' ', $parts);",
        "خروجی نمونه:\nPHP PHP PHP PHP PHP\nنکته: نمونهٔ درس «Efficient String Processing» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1278,
        "Caching Fundamentals",
        "این درس به موضوع «Caching Fundamentals» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["Caching Fundamentals: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "Caching Fundamentals: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1278: Caching Fundamentals\n$cache = [];\n$key = 'user:1';\n$cache[$key] = 'Sara';\necho $cache[$key] ?? 'miss';",
        "خروجی نمونه:\nSara\nنکته: نمونهٔ درس «Caching Fundamentals» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1279,
        "Application Caching",
        "این درس به موضوع «Application Caching» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["Application Caching: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "Application Caching: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1279: Application Caching\n$cache = ['products' => ['Book', 'Pen']];\necho isset($cache['products']) ? 'Served from application cache: ' . count($cache['products']) . ' products' : 'Cache miss';",
        "خروجی نمونه:\nServed from application cache: 2 products\nنکته: نمونهٔ درس «Application Caching» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1280,
        "File-Based Caching",
        "این درس به موضوع «File-Based Caching» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["File-Based Caching: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "File-Based Caching: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1280: File-Based Caching\n$file = tempnam(sys_get_temp_dir(), 'php-cache-');\nfile_put_contents($file, json_encode(['value' => 'cached']));\n$data = json_decode(file_get_contents($file), true);\necho $data['value'];\nunlink($file);",
        "خروجی نمونه:\ncached\nنکته: نمونهٔ درس «File-Based Caching» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1281,
        "Redis Caching",
        "این درس به موضوع «Redis Caching» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["Redis Caching: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "Redis Caching: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1281: Redis Caching\n// نیازمند سرور Redis و افزونه redis\n$redis = new Redis();\n$redis->connect('127.0.0.1', 6379);\n$redis->set('key', 'value');\necho $redis->get('key');",
        "خروجی نمونه:\nvalue\nنکته: نمونهٔ درس «Redis Caching» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1282,
        "Memcached",
        "این درس به موضوع «Memcached» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["Memcached: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "Memcached: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1282: Memcached\n// نیازمند سرور Memcached و افزونه memcached\n$memcached = new Memcached();\n$memcached->addServer('127.0.0.1', 11211);\n$memcached->set('key', 'value');\necho $memcached->get('key');",
        "خروجی نمونه:\nvalue\nنکته: نمونهٔ درس «Memcached» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1283,
        "HTTP Caching",
        "این درس به موضوع «HTTP Caching» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["HTTP Caching: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "HTTP Caching: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1283: HTTP Caching\n$headers = ['Cache-Control' => 'public, max-age=3600', 'ETag' => '\"abc123\"'];\necho json_encode($headers);",
        "خروجی نمونه:\n{\"Cache-Control\":\"public, max-age=3600\",\"ETag\":\"\\\"abc123\\\"\"}\nنکته: نمونهٔ درس «HTTP Caching» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1284,
        "Full-Page Caching",
        "این درس به موضوع «Full-Page Caching» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["Full-Page Caching: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "Full-Page Caching: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1284: Full-Page Caching\n$cachedHtml = '<h1>Home</h1>';\necho str_contains($cachedHtml, '<h1>') ? 'Serve cached page directly' : 'Generate page';",
        "خروجی نمونه:\nServe cached page directly\nنکته: نمونهٔ درس «Full-Page Caching» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1285,
        "Lazy Loading",
        "این درس به موضوع «Lazy Loading» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["Lazy Loading: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "Lazy Loading: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1285: Lazy Loading\n$load = fn() => ['data' => 'loaded on demand'];\necho $load()['data'];",
        "خروجی نمونه:\nloaded on demand\nنکته: نمونهٔ درس «Lazy Loading» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1286,
        "Eager Loading",
        "این درس به موضوع «Eager Loading» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["Eager Loading: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "Eager Loading: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1286: Eager Loading\n$users = [['id' => 1, 'posts' => ['a', 'b']], ['id' => 2, 'posts' => []]];\necho count(array_merge(...array_column($users, 'posts'))) . ' posts loaded up front';",
        "خروجی نمونه:\n2 posts loaded up front\nنکته: نمونهٔ درس «Eager Loading» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1287,
        "Asynchronous Processing Concepts",
        "این درس به موضوع «Asynchronous Processing Concepts» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["Asynchronous Processing Concepts: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "Asynchronous Processing Concepts: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1287: Asynchronous Processing Concepts\n$queue = ['send-email' => 'pending'];\necho key($queue) . ' job queued for async processing';",
        "خروجی نمونه:\nsend-email job queued for async processing\nنکته: نمونهٔ درس «Asynchronous Processing Concepts» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1288,
        "Queue Systems",
        "این درس به موضوع «Queue Systems» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["Queue Systems: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "Queue Systems: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1288: Queue Systems\n$queue = new SplQueue();\n$queue->enqueue('job-1');\n$queue->enqueue('job-2');\necho $queue->dequeue();",
        "خروجی نمونه:\njob-1\nنکته: نمونهٔ درس «Queue Systems» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1289,
        "Background Jobs",
        "این درس به موضوع «Background Jobs» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["Background Jobs: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "Background Jobs: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1289: Background Jobs\n$pdo = new PDO('sqlite::memory:');\n$pdo->exec('CREATE TABLE jobs (name TEXT, status TEXT)');\n$pdo->exec(\"INSERT INTO jobs VALUES ('resize-image', 'pending')\");\necho $pdo->query('SELECT status FROM jobs')->fetchColumn();",
        "خروجی نمونه:\npending\nنکته: نمونهٔ درس «Background Jobs» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

    add(1290,
        "PHP Performance Best Practices",
        "این درس به موضوع «PHP Performance Best Practices» در بخش کارایی و بهینه‌سازی Runtime می‌پردازد. معماری Runtime و چرخهٔ PHP و Zend Engine و opcodeها و OPcache و JIT، مدیریت حافظه و reference counting و garbage collection و نشتی و اندازه‌گیری، profiling و benchmark، بهینه‌سازی کوئری و آرایه و رشته، کش، Redis و Memcached و HTTP و full-page caching، lazy و eager loading و صف و job پس‌زمینه را یاد می‌گیرید.",
        ["PHP Performance Best Practices: گلوگاه را با اندازه‌گیری و پروفایل مشخص کنید نه حدس.", "PHP Performance Best Practices: کش و ایندکس و بارگذاری تنبل را با در نظر گرفتن درستی داده و invalidation طراحی کنید.", "تمرین کاربردی: یک مسیر پرتکرار را benchmark کنید و با OPcache یا کش یا کوئری بهینه بهبود دهید."],
        "<?php\n// PHP lesson 1290: PHP Performance Best Practices\n$result = [];\nforeach (['a', 'b', 'c'] as $item) { $result[] = strtoupper($item); }\necho implode(', ', $result);",
        "خروجی نمونه:\nA, B, C\nنکته: نمونهٔ درس «PHP Performance Best Practices» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "قبل و بعد تغییر را اندازه بگیرید و از بهینه‌سازی زودهنگام و پیچیدگی بی‌مورد پرهیز نمایید.",
        "php");

})();
