(function () {
    const add = swiftGroup("32. Swift Concurrency");

    add(1039,
        "Swift Concurrency",
        "Swift Concurrency: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Swift Concurrency: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Swift Concurrency: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Concurrency\nfunc fetchValue() async -> Int {\\n    try? await Task.sleep(nanoseconds: 1_000_000)\\n    return 42\\n}\\nfunc run() async {\\n    let value = await fetchValue()\\n    print(value)\\n}\\nawait run()",
        "42",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Swift Concurrency» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1040,
        "Asynchronous Programming",
        "Asynchronous Programming: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Asynchronous Programming: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Asynchronous Programming: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Asynchronous Programming\nfunc fetchValue() async -> Int {\\n    try? await Task.sleep(nanoseconds: 1_000_000)\\n    return 42\\n}\\nfunc run() async {\\n    let value = await fetchValue()\\n    print(value)\\n}\\nawait run()",
        "42",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Asynchronous Programming» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1041,
        "Parallel Programming",
        "Parallel Programming: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Parallel Programming: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Parallel Programming: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Parallel Programming\nfunc value(_ input: Int) async -> Int {\\n    try? await Task.sleep(nanoseconds: 1_000_000)\\n    return input * 2\\n}\\nasync let first = value(1)\\nasync let second = value(2)\\nprint(await first + second)",
        "6",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Parallel Programming» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1042,
        "Structured Concurrency",
        "Structured Concurrency: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Structured Concurrency: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Structured Concurrency: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Structured Concurrency\nlet sum = await withTaskGroup(of: Int.self) { group in\\n    for number in 1...3 {\\n        group.addTask { number * 2 }\\n    }\\n    var total = 0\\n    for await value in group { total += value }\\n    return total\\n}\\nprint(sum)",
        "12",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Structured Concurrency» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1043,
        "Unstructured Concurrency",
        "Unstructured Concurrency: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Unstructured Concurrency: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Unstructured Concurrency: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Unstructured Concurrency\nlet task = Task {\\n    try? await Task.sleep(nanoseconds: 1_000_000)\\n    return \"done\"\\n}\\nprint(await task.value)",
        "done",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Unstructured Concurrency» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1044,
        "async Keyword",
        "async Keyword: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["async Keyword: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "async Keyword: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// async Keyword\nfunc fetchValue() async -> Int {\\n    try? await Task.sleep(nanoseconds: 1_000_000)\\n    return 42\\n}\\nfunc run() async {\\n    let value = await fetchValue()\\n    print(value)\\n}\\nawait run()",
        "42",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «async Keyword» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1045,
        "await Keyword",
        "await Keyword: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["await Keyword: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "await Keyword: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// await Keyword\nfunc fetchValue() async -> Int {\\n    try? await Task.sleep(nanoseconds: 1_000_000)\\n    return 42\\n}\\nfunc run() async {\\n    let value = await fetchValue()\\n    print(value)\\n}\\nawait run()",
        "42",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «await Keyword» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1046,
        "Asynchronous Functions",
        "Asynchronous Functions: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Asynchronous Functions: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Asynchronous Functions: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Asynchronous Functions\nfunc fetchValue() async -> Int {\\n    try? await Task.sleep(nanoseconds: 1_000_000)\\n    return 42\\n}\\nfunc run() async {\\n    let value = await fetchValue()\\n    print(value)\\n}\\nawait run()",
        "42",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Asynchronous Functions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1047,
        "Asynchronous Properties",
        "Asynchronous Properties: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Asynchronous Properties: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Asynchronous Properties: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Asynchronous Properties\nstruct Config {\\n    var value: Int {\\n        get async { 42 }\\n    }\\n}\\nprint(await Config().value)",
        "42",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Asynchronous Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1048,
        "Asynchronous Sequences",
        "Asynchronous Sequences: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Asynchronous Sequences: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Asynchronous Sequences: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Asynchronous Sequences\nstruct Counter: AsyncSequence, AsyncIteratorProtocol {\\n    let limit: Int\\n    var current = 0\\n    mutating func next() async -> Int? {\\n        guard current < limit else { return nil }\\n        defer { current += 1 }\\n        return current\\n    }\\n    func makeAsyncIterator() -> Counter { self }\\n}\\nfor await value in Counter(limit: 3) {\\n    print(value)\\n}",
        "0\\n1\\n2",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Asynchronous Sequences» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1049,
        "AsyncSequence",
        "AsyncSequence: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["AsyncSequence: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "AsyncSequence: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// AsyncSequence\nstruct Counter: AsyncSequence, AsyncIteratorProtocol {\\n    let limit: Int\\n    var current = 0\\n    mutating func next() async -> Int? {\\n        guard current < limit else { return nil }\\n        defer { current += 1 }\\n        return current\\n    }\\n    func makeAsyncIterator() -> Counter { self }\\n}\\nfor await value in Counter(limit: 3) {\\n    print(value)\\n}",
        "0\\n1\\n2",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «AsyncSequence» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1050,
        "AsyncIteratorProtocol",
        "AsyncIteratorProtocol: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["AsyncIteratorProtocol: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "AsyncIteratorProtocol: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// AsyncIteratorProtocol\nstruct Counter: AsyncSequence, AsyncIteratorProtocol {\\n    let limit: Int\\n    var current = 0\\n    mutating func next() async -> Int? {\\n        guard current < limit else { return nil }\\n        defer { current += 1 }\\n        return current\\n    }\\n    func makeAsyncIterator() -> Counter { self }\\n}\\nfor await value in Counter(limit: 3) {\\n    print(value)\\n}",
        "0\\n1\\n2",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «AsyncIteratorProtocol» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1051,
        "for await Loop",
        "for await Loop: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["for await Loop: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "for await Loop: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// for await Loop\nstruct Counter: AsyncSequence, AsyncIteratorProtocol {\\n    let limit: Int\\n    var current = 0\\n    mutating func next() async -> Int? {\\n        guard current < limit else { return nil }\\n        defer { current += 1 }\\n        return current\\n    }\\n    func makeAsyncIterator() -> Counter { self }\\n}\\nfor await value in Counter(limit: 3) {\\n    print(value)\\n}",
        "0\\n1\\n2",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «for await Loop» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1052,
        "AsyncStream",
        "AsyncStream: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["AsyncStream: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "AsyncStream: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// AsyncStream\nlet stream = AsyncStream<Int> { continuation in\\n    continuation.yield(1)\\n    continuation.finish()\\n}\\nfor await value in stream {\\n    print(value)\\n}",
        "1",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «AsyncStream» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1053,
        "AsyncThrowingStream",
        "AsyncThrowingStream: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["AsyncThrowingStream: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "AsyncThrowingStream: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// AsyncThrowingStream\nenum StreamError: Error { case failed }\\nlet stream = AsyncThrowingStream<Int, Error> { continuation in\\n    continuation.finish(throwing: StreamError.failed)\\n}\\ndo {\\n    for try await _ in stream {}\\n} catch {\\n    print(\"stream failed\")\\n}",
        "stream failed",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «AsyncThrowingStream» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1054,
        "Task",
        "Task: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Task: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Task: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Task\nlet task = Task {\\n    try? await Task.sleep(nanoseconds: 1_000_000)\\n    return \"done\"\\n}\\nprint(await task.value)",
        "done",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Task» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1055,
        "Task Types",
        "Task Types: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Task Types: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Task Types: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Task Types\nlet task = Task {\\n    try? await Task.sleep(nanoseconds: 1_000_000)\\n    return \"done\"\\n}\\nprint(await task.value)",
        "done",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Task Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1056,
        "Task Creation",
        "Task Creation: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Task Creation: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Task Creation: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Task Creation\nlet task = Task {\\n    try? await Task.sleep(nanoseconds: 1_000_000)\\n    return \"done\"\\n}\\nprint(await task.value)",
        "done",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Task Creation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1057,
        "Task Priority",
        "Task Priority: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Task Priority: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Task Priority: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Task Priority\nlet high = Task(priority: .high) { 1 }\\nlet low = Task(priority: .low) { 2 }\\nprint(await high.value + low.value)",
        "3",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Task Priority» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1058,
        "Task Cancellation",
        "Task Cancellation: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Task Cancellation: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Task Cancellation: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Task Cancellation\nlet task = Task {\\n    try Task.checkCancellation()\\n    return \"finished\"\\n}\\ntask.cancel()\\ndo {\\n    print(try await task.value)\\n} catch {\\n    print(\"cancelled\")\\n}",
        "cancelled",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Task Cancellation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1059,
        "Task.sleep()",
        "Task.sleep(): Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Task.sleep(): async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Task.sleep(): Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Task.sleep()\nlet start = Date()\\ntry? await Task.sleep(nanoseconds: 1_000_000)\\nprint(Date().timeIntervalSince(start) >= 0.001)",
        "true",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Task.sleep()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1060,
        "Task.checkCancellation()",
        "Task.checkCancellation(): Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Task.checkCancellation(): async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Task.checkCancellation(): Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Task.checkCancellation()\nlet task = Task {\\n    try Task.checkCancellation()\\n    return \"finished\"\\n}\\ntask.cancel()\\ndo {\\n    print(try await task.value)\\n} catch {\\n    print(\"cancelled\")\\n}",
        "cancelled",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Task.checkCancellation()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1061,
        "Task Groups",
        "Task Groups: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Task Groups: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Task Groups: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Task Groups\nlet sum = await withTaskGroup(of: Int.self) { group in\\n    for number in 1...3 {\\n        group.addTask { number * 2 }\\n    }\\n    var total = 0\\n    for await value in group { total += value }\\n    return total\\n}\\nprint(sum)",
        "12",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Task Groups» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1062,
        "withTaskGroup",
        "withTaskGroup: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["withTaskGroup: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "withTaskGroup: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// withTaskGroup\nlet sum = await withTaskGroup(of: Int.self) { group in\\n    for number in 1...3 {\\n        group.addTask { number * 2 }\\n    }\\n    var total = 0\\n    for await value in group { total += value }\\n    return total\\n}\\nprint(sum)",
        "12",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «withTaskGroup» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1063,
        "withThrowingTaskGroup",
        "withThrowingTaskGroup: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["withThrowingTaskGroup: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "withThrowingTaskGroup: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// withThrowingTaskGroup\nenum TaskError: Error { case failed }\\ndo {\\n    let values = try await withThrowingTaskGroup(of: Int.self) { group in\\n        group.addTask { 1 }\\n        group.addTask { throw TaskError.failed }\\n        var result: [Int] = []\\n        for try await value in group { result.append(value) }\\n        return result\\n    }\\n    print(values)\\n} catch {\\n    print(\"failed\")\\n}",
        "failed",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «withThrowingTaskGroup» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1064,
        "Child Tasks",
        "Child Tasks: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Child Tasks: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Child Tasks: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Child Tasks\nenum TaskError: Error { case failed }\\ndo {\\n    let values = try await withThrowingTaskGroup(of: Int.self) { group in\\n        group.addTask { 1 }\\n        group.addTask { throw TaskError.failed }\\n        var result: [Int] = []\\n        for try await value in group { result.append(value) }\\n        return result\\n    }\\n    print(values)\\n} catch {\\n    print(\"failed\")\\n}",
        "failed",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Child Tasks» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1065,
        "Task Local Values",
        "Task Local Values: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Task Local Values: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Task Local Values: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Task Local Values\nenum Keys {\\n    @TaskLocal static var requestID = \"none\"\\n}\\nprint(Keys.requestID)\\nawait Keys.$requestID.withValue(\"req-1\") {\\n    print(Keys.requestID)\\n}",
        "none\\nreq-1",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Task Local Values» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1066,
        "async let",
        "async let: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["async let: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "async let: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// async let\nfunc value(_ input: Int) async -> Int {\\n    try? await Task.sleep(nanoseconds: 1_000_000)\\n    return input * 2\\n}\\nasync let first = value(1)\\nasync let second = value(2)\\nprint(await first + second)",
        "6",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «async let» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1067,
        "Parallel Async Tasks",
        "Parallel Async Tasks: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Parallel Async Tasks: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Parallel Async Tasks: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Parallel Async Tasks\nfunc value(_ input: Int) async -> Int {\\n    try? await Task.sleep(nanoseconds: 1_000_000)\\n    return input * 2\\n}\\nasync let first = value(1)\\nasync let second = value(2)\\nprint(await first + second)",
        "6",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Parallel Async Tasks» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1068,
        "Task Isolation",
        "Task Isolation: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Task Isolation: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Task Isolation: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Task Isolation\n@MainActor\\nfunc updateLabel() -> String { \"updated\" }\\nprint(await updateLabel())",
        "updated",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Task Isolation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1069,
        "Actors",
        "Actors: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Actors: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Actors: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Actors\nactor Counter {\\n    private var value = 0\\n    func increment() -> Int {\\n        value += 1\\n        return value\\n    }\\n}\\nlet counter = Counter()\\nprint(await counter.increment(), await counter.increment())",
        "1 2",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Actors» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1070,
        "Actor Types",
        "Actor Types: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Actor Types: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Actor Types: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Actor Types\nactor Counter {\\n    private var value = 0\\n    func increment() -> Int {\\n        value += 1\\n        return value\\n    }\\n}\\nlet counter = Counter()\\nprint(await counter.increment(), await counter.increment())",
        "1 2",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Actor Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1071,
        "Actor Isolation",
        "Actor Isolation: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Actor Isolation: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Actor Isolation: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Actor Isolation\nactor Counter {\\n    private var value = 0\\n    func increment() -> Int {\\n        value += 1\\n        return value\\n    }\\n}\\nlet counter = Counter()\\nprint(await counter.increment(), await counter.increment())",
        "1 2",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Actor Isolation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1072,
        "Actor State",
        "Actor State: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Actor State: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Actor State: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Actor State\nactor Counter {\\n    private var value = 0\\n    func increment() -> Int {\\n        value += 1\\n        return value\\n    }\\n}\\nlet counter = Counter()\\nprint(await counter.increment(), await counter.increment())",
        "1 2",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Actor State» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1073,
        "Actor Methods",
        "Actor Methods: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Actor Methods: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Actor Methods: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Actor Methods\nactor Bank {\\n    var balance = 0\\n    func deposit(_ amount: Int) async -> Int {\\n        try? await Task.sleep(nanoseconds: 1_000_000)\\n        balance += amount\\n        return balance\\n    }\\n}\\nlet bank = Bank()\\nprint(await bank.deposit(10))",
        "10",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Actor Methods» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1074,
        "Actor Reentrancy",
        "Actor Reentrancy: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Actor Reentrancy: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Actor Reentrancy: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Actor Reentrancy\nactor Bank {\\n    var balance = 0\\n    func deposit(_ amount: Int) async -> Int {\\n        try? await Task.sleep(nanoseconds: 1_000_000)\\n        balance += amount\\n        return balance\\n    }\\n}\\nlet bank = Bank()\\nprint(await bank.deposit(10))",
        "10",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Actor Reentrancy» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1075,
        "Global Actors",
        "Global Actors: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Global Actors: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Global Actors: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Global Actors\n@globalActor\\nactor NetworkActor {\\n    static let shared = NetworkActor()\\n}\\n@NetworkActor\\nfunc send() -> String { \"sent\" }\\nprint(await send())",
        "sent",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Global Actors» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1076,
        "@globalActor",
        "@globalActor: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["@globalActor: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "@globalActor: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @globalActor\n@globalActor\\nactor NetworkActor {\\n    static let shared = NetworkActor()\\n}\\n@NetworkActor\\nfunc send() -> String { \"sent\" }\\nprint(await send())",
        "sent",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «@globalActor» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1077,
        "MainActor",
        "MainActor: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["MainActor: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "MainActor: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// MainActor\n@MainActor\\nfinal class ViewModel {\\n    var title = \"Home\"\\n}\\nlet model = await ViewModel()\\nprint(await model.title)",
        "Home",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «MainActor» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1078,
        "@MainActor",
        "@MainActor: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["@MainActor: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "@MainActor: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @MainActor\n@MainActor\\nfinal class ViewModel {\\n    var title = \"Home\"\\n}\\nlet model = await ViewModel()\\nprint(await model.title)",
        "Home",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «@MainActor» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1079,
        "Sendable",
        "Sendable: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Sendable: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Sendable: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Sendable\nstruct Payload: Sendable {\\n    let id: Int\\n}\\nfunc send(_ payload: @Sendable Payload) -> Int { payload.id }\\nprint(send(Payload(id: 7)))",
        "7",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Sendable» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1080,
        "@Sendable",
        "@Sendable: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["@Sendable: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "@Sendable: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @Sendable\nstruct Payload: Sendable {\\n    let id: Int\\n}\\nfunc send(_ payload: @Sendable Payload) -> Int { payload.id }\\nprint(send(Payload(id: 7)))",
        "7",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «@Sendable» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1081,
        "Sendability Checking",
        "Sendability Checking: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Sendability Checking: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Sendability Checking: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Sendability Checking\nstruct Payload: Sendable {\\n    let id: Int\\n}\\nfunc send(_ payload: @Sendable Payload) -> Int { payload.id }\\nprint(send(Payload(id: 7)))",
        "7",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Sendability Checking» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1082,
        "Sendable Types",
        "Sendable Types: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Sendable Types: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Sendable Types: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Sendable Types\nstruct Payload: Sendable {\\n    let id: Int\\n}\\nfunc send(_ payload: @Sendable Payload) -> Int { payload.id }\\nprint(send(Payload(id: 7)))",
        "7",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Sendable Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1083,
        "Nonisolated Declarations",
        "Nonisolated Declarations: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Nonisolated Declarations: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Nonisolated Declarations: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Nonisolated Declarations\nactor Profile {\\n    let name = \"Swift\"\\n    nonisolated func title() -> String { \"Profile: \\\\(name)\" }\\n}\\nlet profile = Profile()\\nprint(profile.title())",
        "Profile: Swift",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Nonisolated Declarations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1084,
        "nonisolated Keyword",
        "nonisolated Keyword: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["nonisolated Keyword: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "nonisolated Keyword: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// nonisolated Keyword\nactor Profile {\\n    let name = \"Swift\"\\n    nonisolated func title() -> String { \"Profile: \\\\(name)\" }\\n}\\nlet profile = Profile()\\nprint(profile.title())",
        "Profile: Swift",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «nonisolated Keyword» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1085,
        "isolated Parameters",
        "isolated Parameters: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["isolated Parameters: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "isolated Parameters: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// isolated Parameters\nactor Profile {\\n    let name = \"Swift\"\\n    nonisolated func title() -> String { \"Profile: \\\\(name)\" }\\n}\\nlet profile = Profile()\\nprint(profile.title())",
        "Profile: Swift",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «isolated Parameters» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1086,
        "Isolation Domains",
        "Isolation Domains: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Isolation Domains: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Isolation Domains: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Isolation Domains\nactor Profile {\\n    let name = \"Swift\"\\n    nonisolated func title() -> String { \"Profile: \\\\(name)\" }\\n}\\nlet profile = Profile()\\nprint(profile.title())",
        "Profile: Swift",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Isolation Domains» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1087,
        "Data Races",
        "Data Races: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Data Races: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Data Races: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Data Races\nlet lock = NSLock()\\nvar shared = 0\\nlock.lock()\\nshared += 1\\nlock.unlock()\\nprint(shared)",
        "1",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Data Races» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1088,
        "Race Conditions",
        "Race Conditions: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Race Conditions: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Race Conditions: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Race Conditions\nlet lock = NSLock()\\nvar shared = 0\\nlock.lock()\\nshared += 1\\nlock.unlock()\\nprint(shared)",
        "1",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Race Conditions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1089,
        "Thread Safety",
        "Thread Safety: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Thread Safety: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Thread Safety: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Thread Safety\nlet lock = NSLock()\\nvar shared = 0\\nlock.lock()\\nshared += 1\\nlock.unlock()\\nprint(shared)",
        "1",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Thread Safety» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1090,
        "Continuations",
        "Continuations: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Continuations: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Continuations: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Continuations\nfunc legacyValue() async -> Int {\\n    await withCheckedContinuation { continuation in\\n        continuation.resume(returning: 5)\\n    }\\n}\\nprint(await legacyValue())",
        "5",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Continuations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1091,
        "CheckedContinuation",
        "CheckedContinuation: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["CheckedContinuation: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "CheckedContinuation: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// CheckedContinuation\nfunc legacyValue() async -> Int {\\n    await withCheckedContinuation { continuation in\\n        continuation.resume(returning: 5)\\n    }\\n}\\nprint(await legacyValue())",
        "5",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «CheckedContinuation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1092,
        "UnsafeContinuation",
        "UnsafeContinuation: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["UnsafeContinuation: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "UnsafeContinuation: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// UnsafeContinuation\nfunc failing() async throws -> Int {\\n    try await withCheckedThrowingContinuation { continuation in\\n        continuation.resume(throwing: TaskError.failed)\\n    }\\n}\\ndo {\\n    print(try await failing())\\n} catch {\\n    print(\"thrown\")\\n}",
        "thrown",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «UnsafeContinuation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1093,
        "withCheckedContinuation",
        "withCheckedContinuation: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["withCheckedContinuation: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "withCheckedContinuation: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// withCheckedContinuation\nfunc legacyValue() async -> Int {\\n    await withCheckedContinuation { continuation in\\n        continuation.resume(returning: 5)\\n    }\\n}\\nprint(await legacyValue())",
        "5",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «withCheckedContinuation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1094,
        "withCheckedThrowingContinuation",
        "withCheckedThrowingContinuation: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["withCheckedThrowingContinuation: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "withCheckedThrowingContinuation: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// withCheckedThrowingContinuation\nfunc failing() async throws -> Int {\\n    try await withCheckedThrowingContinuation { continuation in\\n        continuation.resume(throwing: TaskError.failed)\\n    }\\n}\\ndo {\\n    print(try await failing())\\n} catch {\\n    print(\"thrown\")\\n}",
        "thrown",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «withCheckedThrowingContinuation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1095,
        "Cancellation Handling",
        "Cancellation Handling: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Cancellation Handling: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Cancellation Handling: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Cancellation Handling\nlet task = Task {\\n    try Task.checkCancellation()\\n    return \"finished\"\\n}\\ntask.cancel()\\ndo {\\n    print(try await task.value)\\n} catch {\\n    print(\"cancelled\")\\n}",
        "cancelled",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Cancellation Handling» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1096,
        "Concurrency Error Handling",
        "Concurrency Error Handling: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Concurrency Error Handling: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Concurrency Error Handling: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Concurrency Error Handling\nenum TaskError: Error { case failed }\\ndo {\\n    let values = try await withThrowingTaskGroup(of: Int.self) { group in\\n        group.addTask { 1 }\\n        group.addTask { throw TaskError.failed }\\n        var result: [Int] = []\\n        for try await value in group { result.append(value) }\\n        return result\\n    }\\n    print(values)\\n} catch {\\n    print(\"failed\")\\n}",
        "failed",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Concurrency Error Handling» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1097,
        "Legacy Callback Integration",
        "Legacy Callback Integration: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Legacy Callback Integration: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Legacy Callback Integration: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Legacy Callback Integration\nfunc fetch(_ completion: @escaping (Int) -> Void) { completion(9) }\\nfunc fetchAsync() async -> Int {\\n    await withCheckedContinuation { continuation in\\n        fetch { continuation.resume(returning: $0) }\\n    }\\n}\\nprint(await fetchAsync())",
        "9",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Legacy Callback Integration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1098,
        "Async vs Threads",
        "Async vs Threads: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Async vs Threads: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Async vs Threads: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Async vs Threads\nfunc fetch(_ completion: @escaping (Int) -> Void) { completion(9) }\\nfunc fetchAsync() async -> Int {\\n    await withCheckedContinuation { continuation in\\n        fetch { continuation.resume(returning: $0) }\\n    }\\n}\\nprint(await fetchAsync())",
        "9",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Async vs Threads» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1099,
        "Concurrency Best Practices",
        "Concurrency Best Practices: Swift Concurrency با async/await، Task، actor و Sendable برنامه‌های همزمان ایمن و خوانا می‌نویسد.",
        ["Concurrency Best Practices: async/await توابع ناهمگام را خطی می‌کند؛ Task و Task Group کارهای همزمان ساختاریافته ایجاد می‌کنند و لغو و اولویت را مدیریت می‌کنند.", "Concurrency Best Practices: Actorها حالت مشترک را ایزوله می‌کنند، MainActor اجرای UI را روی رشتهٔ اصلی نگه می‌دارد و Sendable از انتقال ایمن داده میان وظایف محافظت می‌کند.", "این درس بخشی از «32. Swift Concurrency» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Concurrency Best Practices\nfunc fetch(_ completion: @escaping (Int) -> Void) { completion(9) }\\nfunc fetchAsync() async -> Int {\\n    await withCheckedContinuation { continuation in\\n        fetch { continuation.resume(returning: $0) }\\n    }\\n}\\nprint(await fetchAsync())",
        "9",
        "تا جای ممکن structured concurrency را ترجیح بده، از actor برای حالت مشترک استفاده کن و داده‌های قابل انتقال را Sendable کن. (تمرین «Concurrency Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
