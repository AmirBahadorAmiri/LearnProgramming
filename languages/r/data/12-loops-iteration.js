(function () {
    const add = rGroup("12. R Loops and Iteration");

    add(421, "R Loops", "R Loops یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["R Loops: break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در R Loops با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# R Loops\ntotal <- 0\nfor (x in 1:5) total <- total + x\ncat(total, \"\\n\")",
        "15",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(422, "for Loop", "for Loop یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["for Loop: break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در for Loop با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# for Loop\ntotal <- 0\nfor (x in 1:5) total <- total + x\ncat(total, \"\\n\")",
        "15",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(423, "while Loop", "while Loop یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["while Loop: break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در while Loop با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# while Loop\ni <- 1\nwhile (i <= 3) i <- i + 1\ncat(i, \"\\n\")",
        "4",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(424, "repeat Loop", "repeat Loop یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["repeat Loop: break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در repeat Loop با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# repeat Loop\ni <- 0\nrepeat {\n  i <- i + 1\n  if (i == 3) break\n}\ncat(i, \"\\n\")",
        "3",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(425, "Nested Loops", "Nested Loops یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["Nested Loops: break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در Nested Loops با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# Nested Loops\ntotal <- 0\nfor (i in 1:2) for (j in 1:3) total <- total + i * j\ncat(total, \"\\n\")",
        "18",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(426, "Loop Sequences", "Loop Sequences یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["Loop Sequences: break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در Loop Sequences با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# Loop Sequences\ntotal <- 0\nfor (x in 1:5) total <- total + x\ncat(total, \"\\n\")",
        "15",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(427, "Looping Over Vectors", "Looping Over Vectors یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["Looping Over Vectors: break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در Looping Over Vectors با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# Looping Over Vectors\ntotal <- 0\nfor (x in 1:5) total <- total + x\ncat(total, \"\\n\")",
        "15",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(428, "Looping Over Lists", "Looping Over Lists یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["Looping Over Lists: break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در Looping Over Lists با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# Looping Over Lists\nl <- list(a = 1, b = 2)\ns <- 0\nfor (v in l) s <- s + v\ncat(s, \"\\n\")",
        "3",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(429, "Looping Over Matrices", "Looping Over Matrices یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["Looping Over Matrices: break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در Looping Over Matrices با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# Looping Over Matrices\nm <- matrix(1:4, 2)\ns <- 0\nfor (v in m) s <- s + v\ncat(s, \"\\n\")",
        "10",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(430, "Looping Over Data Frames", "Looping Over Data Frames یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["Looping Over Data Frames: break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در Looping Over Data Frames با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# Looping Over Data Frames\ndf <- data.frame(a = 1:3, b = 4:6)\ns <- 0\nfor (v in df$b) s <- s + v\ncat(s, \"\\n\")",
        "15",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(431, "break Statement", "break Statement یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["break Statement: break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در break Statement با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# break Statement\ns <- 0\nfor (i in 1:10) {\n  if (i > 5) break\n  if (i %% 2 == 0) next\n  s <- s + i\n}\ncat(s, \"\\n\")",
        "9",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(432, "next Statement", "next Statement یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["next Statement: break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در next Statement با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# next Statement\ns <- 0\nfor (i in 1:10) {\n  if (i > 5) break\n  if (i %% 2 == 0) next\n  s <- s + i\n}\ncat(s, \"\\n\")",
        "9",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(433, "Loop Control", "Loop Control یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["Loop Control: break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در Loop Control با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# Loop Control\ns <- 0\nfor (i in 1:10) {\n  if (i > 5) break\n  if (i %% 2 == 0) next\n  s <- s + i\n}\ncat(s, \"\\n\")",
        "9",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(434, "Loop Conditions", "Loop Conditions یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["Loop Conditions: break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در Loop Conditions با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# Loop Conditions\ni <- 0\nwhile (TRUE) {\n  i <- i + 1\n  if (i >= 2) break\n}\ncat(i, \"\\n\")",
        "2",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(435, "Infinite Loops", "Infinite Loops یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["Infinite Loops: break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در Infinite Loops با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# Infinite Loops\ni <- 0\nwhile (TRUE) {\n  i <- i + 1\n  if (i >= 2) break\n}\ncat(i, \"\\n\")",
        "2",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(436, "Loop Performance", "Loop Performance یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["Loop Performance: break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در Loop Performance با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# Loop Performance\ns <- 0\nfor (i in 1:100) s <- s + i\ncat(s == sum(1:100), \"\\n\")",
        "TRUE",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(437, "Vectorization vs Loops", "Vectorization vs Loops یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["Vectorization vs Loops: break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در Vectorization vs Loops با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# Vectorization vs Loops\ns <- 0\nfor (i in 1:100) s <- s + i\ncat(s == sum(1:100), \"\\n\")",
        "TRUE",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(438, "apply() Family", "apply() Family یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["apply() Family: break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در apply() Family با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# apply() Family\ncat(unlist(lapply(1:3, function(x) x^2)), \"\\n\")",
        "1 4 9",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(439, "lapply()", "lapply() یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["lapply(): break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در lapply() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# lapply()\ncat(unlist(lapply(1:3, function(x) x * 2)), \"\\n\")",
        "2 4 6",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(440, "sapply()", "sapply() یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["sapply(): break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در sapply() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# sapply()\ncat(sapply(1:3, function(x) x * 2), \"\\n\")",
        "2 4 6",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(441, "vapply()", "vapply() یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["vapply(): break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در vapply() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# vapply()\ncat(vapply(1:3, function(x) x^2, numeric(1)), \"\\n\")",
        "1 4 9",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(442, "apply()", "apply() یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["apply(): break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در apply() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# apply()\nm <- matrix(1:4, 2)\ncat(apply(m, 1, sum), \"\\n\")",
        "4 6",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(443, "tapply()", "tapply() یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["tapply(): break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در tapply() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# tapply()\nx <- c(1, 2, 3, 4)\ng <- c(\"a\", \"a\", \"b\", \"b\")\ncat(tapply(x, g, mean), \"\\n\")",
        "1.5 3.5",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(444, "mapply()", "mapply() یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["mapply(): break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در mapply() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# mapply()\ncat(mapply(function(x, y) x + y, 1:3, 4:6), \"\\n\")",
        "5 7 9",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(445, "rapply()", "rapply() یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["rapply(): break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در rapply() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# rapply()\nl <- list(a = 1, b = list(c = 2))\ncat(unlist(rapply(l, function(x) x * 10, how = \"unlist\")), \"\\n\")",
        "10 20",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(446, "eapply()", "eapply() یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["eapply(): break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در eapply() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# eapply()\ne <- new.env()\ne$a <- 1\ne$b <- 2\ncat(sort(unlist(eapply(e, function(x) x + 1))), \"\\n\")",
        "2 3",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(447, "replicate()", "replicate() یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["replicate(): break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در replicate() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# replicate()\ncat(replicate(3, 1 + 1), \"\\n\")",
        "2 2 2",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(448, "Reduce()", "Reduce() یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["Reduce(): break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در Reduce() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# Reduce()\ncat(Reduce(\"+\", 1:5), \"\\n\")\ncat(Filter(function(x) x %% 2 == 0, 1:6), \"\\n\")\ncat(Find(function(x) x > 3, 1:5), Position(function(x) x > 3, 1:5), \"\\n\")\npositive <- Negate(function(x) x < 0)\ncat(positive(2), positive(-1), \"\\n\")",
        "15\n2 4 6\n4 4\nTRUE FALSE",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(449, "Filter()", "Filter() یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["Filter(): break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در Filter() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# Filter()\ncat(Reduce(\"+\", 1:5), \"\\n\")\ncat(Filter(function(x) x %% 2 == 0, 1:6), \"\\n\")\ncat(Find(function(x) x > 3, 1:5), Position(function(x) x > 3, 1:5), \"\\n\")\npositive <- Negate(function(x) x < 0)\ncat(positive(2), positive(-1), \"\\n\")",
        "15\n2 4 6\n4 4\nTRUE FALSE",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(450, "Map()", "Map() یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["Map(): break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در Map() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# Map()\ncat(Reduce(\"+\", 1:5), \"\\n\")\ncat(Filter(function(x) x %% 2 == 0, 1:6), \"\\n\")\ncat(Find(function(x) x > 3, 1:5), Position(function(x) x > 3, 1:5), \"\\n\")\npositive <- Negate(function(x) x < 0)\ncat(positive(2), positive(-1), \"\\n\")",
        "15\n2 4 6\n4 4\nTRUE FALSE",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(451, "Negate()", "Negate() یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["Negate(): break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در Negate() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# Negate()\ncat(Reduce(\"+\", 1:5), \"\\n\")\ncat(Filter(function(x) x %% 2 == 0, 1:6), \"\\n\")\ncat(Find(function(x) x > 3, 1:5), Position(function(x) x > 3, 1:5), \"\\n\")\npositive <- Negate(function(x) x < 0)\ncat(positive(2), positive(-1), \"\\n\")",
        "15\n2 4 6\n4 4\nTRUE FALSE",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(452, "Position()", "Position() یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["Position(): break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در Position() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# Position()\ncat(Reduce(\"+\", 1:5), \"\\n\")\ncat(Filter(function(x) x %% 2 == 0, 1:6), \"\\n\")\ncat(Find(function(x) x > 3, 1:5), Position(function(x) x > 3, 1:5), \"\\n\")\npositive <- Negate(function(x) x < 0)\ncat(positive(2), positive(-1), \"\\n\")",
        "15\n2 4 6\n4 4\nTRUE FALSE",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(453, "Find()", "Find() یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["Find(): break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در Find() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# Find()\ncat(Reduce(\"+\", 1:5), \"\\n\")\ncat(Filter(function(x) x %% 2 == 0, 1:6), \"\\n\")\ncat(Find(function(x) x > 3, 1:5), Position(function(x) x > 3, 1:5), \"\\n\")\npositive <- Negate(function(x) x < 0)\ncat(positive(2), positive(-1), \"\\n\")",
        "15\n2 4 6\n4 4\nTRUE FALSE",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(454, "Anonymous Functions in Iteration", "Anonymous Functions in Iteration یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["Anonymous Functions in Iteration: break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در Anonymous Functions in Iteration با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# Anonymous Functions in Iteration\ncat(sapply(1:3, function(x) x + 1), \"\\n\")",
        "2 3 4",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(455, "purrr Package", "purrr Package یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["purrr Package: break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در purrr Package با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# purrr Package\n# install.packages(\"purrr\")\nlibrary(purrr)\ncat(unlist(map(1:3, ~ .x * 2)), \"\\n\")",
        "2 4 6",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(456, "map()", "map() یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["map(): break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در map() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# map()\ncat(Reduce(\"+\", 1:5), \"\\n\")\ncat(Filter(function(x) x %% 2 == 0, 1:6), \"\\n\")\ncat(Find(function(x) x > 3, 1:5), Position(function(x) x > 3, 1:5), \"\\n\")\npositive <- Negate(function(x) x < 0)\ncat(positive(2), positive(-1), \"\\n\")",
        "15\n2 4 6\n4 4\nTRUE FALSE",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(457, "map2()", "map2() یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["map2(): break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در map2() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# map2()\nlibrary(purrr)\ncat(unlist(map2(1:3, 4:6, ~ .x + .y)), \"\\n\")",
        "5 7 9",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(458, "pmap()", "pmap() یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["pmap(): break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در pmap() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# pmap()\nlibrary(purrr)\ncat(unlist(pmap(list(1:2, 3:4, 5:6), ~ ..1 + ..2 + ..3)), \"\\n\")",
        "9 12",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(459, "walk()", "walk() یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["walk(): break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در walk() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# walk()\nlibrary(purrr)\nx <- 0\nwalk(1:3, function(v) x <<- x + v)\ncat(x, \"\\n\")",
        "6",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(460, "map_if()", "map_if() یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["map_if(): break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در map_if() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# map_if()\nlibrary(purrr)\ncat(unlist(map_if(1:4, ~ .x %% 2 == 0, ~ .x * 10)), \"\\n\")",
        "1 20 3 40",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(461, "map_at()", "map_at() یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["map_at(): break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در map_at() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# map_at()\nlibrary(purrr)\ncat(unlist(map_at(1:4, c(1, 3), ~ .x * 10)), \"\\n\")",
        "10 2 30 4",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(462, "map_dbl()", "map_dbl() یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["map_dbl(): break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در map_dbl() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# map_dbl()\nlibrary(purrr)\ncat(map_dbl(1:3, ~ .x * 1.5), \"\\n\")",
        "1.5 3 4.5",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(463, "map_chr()", "map_chr() یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["map_chr(): break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در map_chr() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# map_chr()\nlibrary(purrr)\ncat(map_chr(1:3, ~ paste0(\"v\", .x)), \"\\n\")",
        "v1 v2 v3",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(464, "map_lgl()", "map_lgl() یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["map_lgl(): break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در map_lgl() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# map_lgl()\nlibrary(purrr)\ncat(map_lgl(1:3, ~ .x > 1), \"\\n\")",
        "FALSE TRUE TRUE",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

    add(465, "map_int()", "map_int() یکی از درس‌های دورهٔ R است. حلقه‌های for، while و repeat جریان کنترل را تکرار می‌کنند و خانوادهٔ apply و purrr جایگزین‌های برداری و تابعی هستند.",
        ["map_int(): break و next اجرای حلقه را کنترل می‌کنند و preallocation یا vectorization عملکرد را بالا می‌برد.","در map_int() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","lapply، sapply، vapply، apply و map توابع را روی عناصر، ستون‌ها یا ماتریس‌ها اعمال می‌کنند."],
        "# map_int()\nlibrary(purrr)\ncat(map_int(1:3, ~ .x * 2L), \"\\n\")",
        "2 4 6",
        "در R معمولاً vectorization یا apply سریع‌تر و خواناتر از حلقه‌های دستی روی بردارهاست.");

})();
