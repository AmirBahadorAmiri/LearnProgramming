(function () {
    const add = kotlinGroup("37. Kotlin Channels and Concurrency");

    add(751,
        "Introduction to Channels",
        "این درس به موضوع «Introduction to Channels» در بخش Channelها و همزمانی می‌پردازد. Channel API، ساخت کانال، send و receive، ظرفیت‌های rendezvous، buffered، conflated و unlimited، بستن و لغو، پیمایش، الگوهای producer-consumer و pipeline، select، Mutex و وضعیت مشترک و thread safety را یاد می‌گیرید.",
        ["Introduction to Channels: نوع کانال و سیاست ظرفیت آن را بر اساس الگوی تولید و مصرف انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Introduction to Channels: Channelها برای ارتباط بین coroutineها هستند و close پایان جریان را اعلام می‌کند؛ Mutex از دسترسی همزمان به وضعیت مشترک محافظت می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک producer و consumer با Channel بسازید و با close و for loop آن را جمع‌بندی کنید."],
        "import kotlinx.coroutines.channels.Channel\nimport kotlinx.coroutines.launch\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val channel = Channel<Int>()\n    launch { channel.send(1); channel.close() }\n    for (value in channel) println(value)\n}\n// Kotlin lesson 751: Introduction to Channels",
        "خروجی نمونه:\n1\nنکته: خروجی نمونهٔ درس «Introduction to Channels» را با کد مقایسه کنید.",
        "تا وقتی Channel لازم نیست از Flow یا ساختارهای بالاتر استفاده کنید؛ برای تغییر وضعیت مشترک Mutex یا ساختار امن انتخاب نمایید.",
        "kotlin");

    add(752,
        "Channel API",
        "این درس به موضوع «Channel API» در بخش Channelها و همزمانی می‌پردازد. Channel API، ساخت کانال، send و receive، ظرفیت‌های rendezvous، buffered، conflated و unlimited، بستن و لغو، پیمایش، الگوهای producer-consumer و pipeline، select، Mutex و وضعیت مشترک و thread safety را یاد می‌گیرید.",
        ["Channel API: نوع کانال و سیاست ظرفیت آن را بر اساس الگوی تولید و مصرف انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Channel API: Channelها برای ارتباط بین coroutineها هستند و close پایان جریان را اعلام می‌کند؛ Mutex از دسترسی همزمان به وضعیت مشترک محافظت می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک producer و consumer با Channel بسازید و با close و for loop آن را جمع‌بندی کنید."],
        "import kotlinx.coroutines.channels.Channel\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val channel = Channel<String>()\n    channel.send(\"پیام\")\n    println(channel.receive())\n    channel.close()\n}\n// Kotlin lesson 752: Channel API",
        "خروجی نمونه:\nپیام\nنکته: خروجی نمونهٔ درس «Channel API» را با کد مقایسه کنید.",
        "تا وقتی Channel لازم نیست از Flow یا ساختارهای بالاتر استفاده کنید؛ برای تغییر وضعیت مشترک Mutex یا ساختار امن انتخاب نمایید.",
        "kotlin");

    add(753,
        "Channel Creation",
        "این درس به موضوع «Channel Creation» در بخش Channelها و همزمانی می‌پردازد. Channel API، ساخت کانال، send و receive، ظرفیت‌های rendezvous، buffered، conflated و unlimited، بستن و لغو، پیمایش، الگوهای producer-consumer و pipeline، select، Mutex و وضعیت مشترک و thread safety را یاد می‌گیرید.",
        ["Channel Creation: نوع کانال و سیاست ظرفیت آن را بر اساس الگوی تولید و مصرف انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Channel Creation: Channelها برای ارتباط بین coroutineها هستند و close پایان جریان را اعلام می‌کند؛ Mutex از دسترسی همزمان به وضعیت مشترک محافظت می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک producer و consumer با Channel بسازید و با close و for loop آن را جمع‌بندی کنید."],
        "import kotlinx.coroutines.channels.Channel\n\nfun main() {\n    val channel = Channel<Int>(capacity = 2)\n    println(channel.isEmpty)\n    channel.close()\n}\n// Kotlin lesson 753: Channel Creation",
        "خروجی نمونه:\ntrue\nنکته: خروجی نمونهٔ درس «Channel Creation» را با کد مقایسه کنید.",
        "تا وقتی Channel لازم نیست از Flow یا ساختارهای بالاتر استفاده کنید؛ برای تغییر وضعیت مشترک Mutex یا ساختار امن انتخاب نمایید.",
        "kotlin");

    add(754,
        "Sending Values",
        "این درس به موضوع «Sending Values» در بخش Channelها و همزمانی می‌پردازد. Channel API، ساخت کانال، send و receive، ظرفیت‌های rendezvous، buffered، conflated و unlimited، بستن و لغو، پیمایش، الگوهای producer-consumer و pipeline، select، Mutex و وضعیت مشترک و thread safety را یاد می‌گیرید.",
        ["Sending Values: نوع کانال و سیاست ظرفیت آن را بر اساس الگوی تولید و مصرف انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Sending Values: Channelها برای ارتباط بین coroutineها هستند و close پایان جریان را اعلام می‌کند؛ Mutex از دسترسی همزمان به وضعیت مشترک محافظت می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک producer و consumer با Channel بسازید و با close و for loop آن را جمع‌بندی کنید."],
        "import kotlinx.coroutines.channels.Channel\nimport kotlinx.coroutines.launch\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val channel = Channel<Int>(2)\n    channel.send(10)\n    channel.send(20)\n    println(channel.receive())\n    println(channel.receive())\n    channel.close()\n}\n// Kotlin lesson 754: Sending Values",
        "خروجی نمونه:\n10\n20\nنکته: خروجی نمونهٔ درس «Sending Values» را با کد مقایسه کنید.",
        "تا وقتی Channel لازم نیست از Flow یا ساختارهای بالاتر استفاده کنید؛ برای تغییر وضعیت مشترک Mutex یا ساختار امن انتخاب نمایید.",
        "kotlin");

    add(755,
        "Receiving Values",
        "این درس به موضوع «Receiving Values» در بخش Channelها و همزمانی می‌پردازد. Channel API، ساخت کانال، send و receive، ظرفیت‌های rendezvous، buffered، conflated و unlimited، بستن و لغو، پیمایش، الگوهای producer-consumer و pipeline، select، Mutex و وضعیت مشترک و thread safety را یاد می‌گیرید.",
        ["Receiving Values: نوع کانال و سیاست ظرفیت آن را بر اساس الگوی تولید و مصرف انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Receiving Values: Channelها برای ارتباط بین coroutineها هستند و close پایان جریان را اعلام می‌کند؛ Mutex از دسترسی همزمان به وضعیت مشترک محافظت می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک producer و consumer با Channel بسازید و با close و for loop آن را جمع‌بندی کنید."],
        "import kotlinx.coroutines.channels.Channel\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val channel = Channel<String>(1)\n    channel.send(\"سلام\")\n    println(channel.receive())\n    channel.close()\n}\n// Kotlin lesson 755: Receiving Values",
        "خروجی نمونه:\nسلام\nنکته: خروجی نمونهٔ درس «Receiving Values» را با کد مقایسه کنید.",
        "تا وقتی Channel لازم نیست از Flow یا ساختارهای بالاتر استفاده کنید؛ برای تغییر وضعیت مشترک Mutex یا ساختار امن انتخاب نمایید.",
        "kotlin");

    add(756,
        "Channel Capacity",
        "این درس به موضوع «Channel Capacity» در بخش Channelها و همزمانی می‌پردازد. Channel API، ساخت کانال، send و receive، ظرفیت‌های rendezvous، buffered، conflated و unlimited، بستن و لغو، پیمایش، الگوهای producer-consumer و pipeline، select، Mutex و وضعیت مشترک و thread safety را یاد می‌گیرید.",
        ["Channel Capacity: نوع کانال و سیاست ظرفیت آن را بر اساس الگوی تولید و مصرف انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Channel Capacity: Channelها برای ارتباط بین coroutineها هستند و close پایان جریان را اعلام می‌کند؛ Mutex از دسترسی همزمان به وضعیت مشترک محافظت می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک producer و consumer با Channel بسازید و با close و for loop آن را جمع‌بندی کنید."],
        "import kotlinx.coroutines.channels.Channel\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val channel = Channel<Int>(capacity = 3)\n    repeat(3) { channel.send(it) }\n    println(channel.isEmpty)\n    repeat(3) { println(channel.receive()) }\n    channel.close()\n}\n// Kotlin lesson 756: Channel Capacity",
        "خروجی نمونه:\nfalse\n0\n1\n2\nنکته: خروجی نمونهٔ درس «Channel Capacity» را با کد مقایسه کنید.",
        "تا وقتی Channel لازم نیست از Flow یا ساختارهای بالاتر استفاده کنید؛ برای تغییر وضعیت مشترک Mutex یا ساختار امن انتخاب نمایید.",
        "kotlin");

    add(757,
        "Rendezvous Channels",
        "این درس به موضوع «Rendezvous Channels» در بخش Channelها و همزمانی می‌پردازد. Channel API، ساخت کانال، send و receive، ظرفیت‌های rendezvous، buffered، conflated و unlimited، بستن و لغو، پیمایش، الگوهای producer-consumer و pipeline، select، Mutex و وضعیت مشترک و thread safety را یاد می‌گیرید.",
        ["Rendezvous Channels: نوع کانال و سیاست ظرفیت آن را بر اساس الگوی تولید و مصرف انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Rendezvous Channels: Channelها برای ارتباط بین coroutineها هستند و close پایان جریان را اعلام می‌کند؛ Mutex از دسترسی همزمان به وضعیت مشترک محافظت می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک producer و consumer با Channel بسازید و با close و for loop آن را جمع‌بندی کنید."],
        "import kotlinx.coroutines.channels.Channel\nimport kotlinx.coroutines.launch\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val channel = Channel<Int>(Channel.RENDEZVOUS)\n    launch { channel.send(7) }\n    println(channel.receive())\n    channel.close()\n}\n// Kotlin lesson 757: Rendezvous Channels",
        "خروجی نمونه:\n7\nنکته: خروجی نمونهٔ درس «Rendezvous Channels» را با کد مقایسه کنید.",
        "تا وقتی Channel لازم نیست از Flow یا ساختارهای بالاتر استفاده کنید؛ برای تغییر وضعیت مشترک Mutex یا ساختار امن انتخاب نمایید.",
        "kotlin");

    add(758,
        "Buffered Channels",
        "این درس به موضوع «Buffered Channels» در بخش Channelها و همزمانی می‌پردازد. Channel API، ساخت کانال، send و receive، ظرفیت‌های rendezvous، buffered، conflated و unlimited، بستن و لغو، پیمایش، الگوهای producer-consumer و pipeline، select، Mutex و وضعیت مشترک و thread safety را یاد می‌گیرید.",
        ["Buffered Channels: نوع کانال و سیاست ظرفیت آن را بر اساس الگوی تولید و مصرف انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Buffered Channels: Channelها برای ارتباط بین coroutineها هستند و close پایان جریان را اعلام می‌کند؛ Mutex از دسترسی همزمان به وضعیت مشترک محافظت می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک producer و consumer با Channel بسازید و با close و for loop آن را جمع‌بندی کنید."],
        "import kotlinx.coroutines.channels.Channel\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val channel = Channel<Int>(Channel.BUFFERED)\n    channel.send(1)\n    channel.send(2)\n    println(channel.receive() + channel.receive())\n    channel.close()\n}\n// Kotlin lesson 758: Buffered Channels",
        "خروجی نمونه:\n3\nنکته: خروجی نمونهٔ درس «Buffered Channels» را با کد مقایسه کنید.",
        "تا وقتی Channel لازم نیست از Flow یا ساختارهای بالاتر استفاده کنید؛ برای تغییر وضعیت مشترک Mutex یا ساختار امن انتخاب نمایید.",
        "kotlin");

    add(759,
        "Conflated Channels",
        "این درس به موضوع «Conflated Channels» در بخش Channelها و همزمانی می‌پردازد. Channel API، ساخت کانال، send و receive، ظرفیت‌های rendezvous، buffered، conflated و unlimited، بستن و لغو، پیمایش، الگوهای producer-consumer و pipeline، select، Mutex و وضعیت مشترک و thread safety را یاد می‌گیرید.",
        ["Conflated Channels: نوع کانال و سیاست ظرفیت آن را بر اساس الگوی تولید و مصرف انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Conflated Channels: Channelها برای ارتباط بین coroutineها هستند و close پایان جریان را اعلام می‌کند؛ Mutex از دسترسی همزمان به وضعیت مشترک محافظت می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک producer و consumer با Channel بسازید و با close و for loop آن را جمع‌بندی کنید."],
        "import kotlinx.coroutines.channels.Channel\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val channel = Channel<Int>(Channel.CONFLATED)\n    channel.send(1)\n    channel.send(2)\n    println(channel.receive())\n    channel.close()\n}\n// Kotlin lesson 759: Conflated Channels",
        "خروجی نمونه:\n2\nنکته: خروجی نمونهٔ درس «Conflated Channels» را با کد مقایسه کنید.",
        "تا وقتی Channel لازم نیست از Flow یا ساختارهای بالاتر استفاده کنید؛ برای تغییر وضعیت مشترک Mutex یا ساختار امن انتخاب نمایید.",
        "kotlin");

    add(760,
        "Unlimited Channels",
        "این درس به موضوع «Unlimited Channels» در بخش Channelها و همزمانی می‌پردازد. Channel API، ساخت کانال، send و receive، ظرفیت‌های rendezvous، buffered، conflated و unlimited، بستن و لغو، پیمایش، الگوهای producer-consumer و pipeline، select، Mutex و وضعیت مشترک و thread safety را یاد می‌گیرید.",
        ["Unlimited Channels: نوع کانال و سیاست ظرفیت آن را بر اساس الگوی تولید و مصرف انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Unlimited Channels: Channelها برای ارتباط بین coroutineها هستند و close پایان جریان را اعلام می‌کند؛ Mutex از دسترسی همزمان به وضعیت مشترک محافظت می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک producer و consumer با Channel بسازید و با close و for loop آن را جمع‌بندی کنید."],
        "import kotlinx.coroutines.channels.Channel\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val channel = Channel<Int>(Channel.UNLIMITED)\n    repeat(100) { channel.send(it) }\n    println(channel.receive())\n    channel.close()\n}\n// Kotlin lesson 760: Unlimited Channels",
        "خروجی نمونه:\n0\nنکته: خروجی نمونهٔ درس «Unlimited Channels» را با کد مقایسه کنید.",
        "تا وقتی Channel لازم نیست از Flow یا ساختارهای بالاتر استفاده کنید؛ برای تغییر وضعیت مشترک Mutex یا ساختار امن انتخاب نمایید.",
        "kotlin");

    add(761,
        "Channel Closing",
        "این درس به موضوع «Channel Closing» در بخش Channelها و همزمانی می‌پردازد. Channel API، ساخت کانال، send و receive، ظرفیت‌های rendezvous، buffered، conflated و unlimited، بستن و لغو، پیمایش، الگوهای producer-consumer و pipeline، select، Mutex و وضعیت مشترک و thread safety را یاد می‌گیرید.",
        ["Channel Closing: نوع کانال و سیاست ظرفیت آن را بر اساس الگوی تولید و مصرف انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Channel Closing: Channelها برای ارتباط بین coroutineها هستند و close پایان جریان را اعلام می‌کند؛ Mutex از دسترسی همزمان به وضعیت مشترک محافظت می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک producer و consumer با Channel بسازید و با close و for loop آن را جمع‌بندی کنید."],
        "import kotlinx.coroutines.channels.Channel\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val channel = Channel<Int>(1)\n    channel.send(1)\n    channel.close()\n    for (value in channel) println(value)\n    println(channel.isClosedForReceive)\n}\n// Kotlin lesson 761: Channel Closing",
        "خروجی نمونه:\n1\ntrue\nنکته: خروجی نمونهٔ درس «Channel Closing» را با کد مقایسه کنید.",
        "تا وقتی Channel لازم نیست از Flow یا ساختارهای بالاتر استفاده کنید؛ برای تغییر وضعیت مشترک Mutex یا ساختار امن انتخاب نمایید.",
        "kotlin");

    add(762,
        "Channel Cancellation",
        "این درس به موضوع «Channel Cancellation» در بخش Channelها و همزمانی می‌پردازد. Channel API، ساخت کانال، send و receive، ظرفیت‌های rendezvous، buffered، conflated و unlimited، بستن و لغو، پیمایش، الگوهای producer-consumer و pipeline، select، Mutex و وضعیت مشترک و thread safety را یاد می‌گیرید.",
        ["Channel Cancellation: نوع کانال و سیاست ظرفیت آن را بر اساس الگوی تولید و مصرف انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Channel Cancellation: Channelها برای ارتباط بین coroutineها هستند و close پایان جریان را اعلام می‌کند؛ Mutex از دسترسی همزمان به وضعیت مشترک محافظت می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک producer و consumer با Channel بسازید و با close و for loop آن را جمع‌بندی کنید."],
        "import kotlinx.coroutines.channels.Channel\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val channel = Channel<Int>(2)\n    channel.send(1)\n    channel.cancel()\n    println(channel.isClosedForReceive)\n}\n// Kotlin lesson 762: Channel Cancellation",
        "خروجی نمونه:\ntrue\nنکته: خروجی نمونهٔ درس «Channel Cancellation» را با کد مقایسه کنید.",
        "تا وقتی Channel لازم نیست از Flow یا ساختارهای بالاتر استفاده کنید؛ برای تغییر وضعیت مشترک Mutex یا ساختار امن انتخاب نمایید.",
        "kotlin");

    add(763,
        "Channel Iteration",
        "این درس به موضوع «Channel Iteration» در بخش Channelها و همزمانی می‌پردازد. Channel API، ساخت کانال، send و receive، ظرفیت‌های rendezvous، buffered، conflated و unlimited، بستن و لغو، پیمایش، الگوهای producer-consumer و pipeline، select، Mutex و وضعیت مشترک و thread safety را یاد می‌گیرید.",
        ["Channel Iteration: نوع کانال و سیاست ظرفیت آن را بر اساس الگوی تولید و مصرف انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Channel Iteration: Channelها برای ارتباط بین coroutineها هستند و close پایان جریان را اعلام می‌کند؛ Mutex از دسترسی همزمان به وضعیت مشترک محافظت می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک producer و consumer با Channel بسازید و با close و for loop آن را جمع‌بندی کنید."],
        "import kotlinx.coroutines.channels.Channel\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val channel = Channel<Int>(3)\n    channel.send(10)\n    channel.send(20)\n    channel.close()\n    for (value in channel) print(\"$value \")\n    println()\n}\n// Kotlin lesson 763: Channel Iteration",
        "خروجی نمونه:\n10 20 \nنکته: خروجی نمونهٔ درس «Channel Iteration» را با کد مقایسه کنید.",
        "تا وقتی Channel لازم نیست از Flow یا ساختارهای بالاتر استفاده کنید؛ برای تغییر وضعیت مشترک Mutex یا ساختار امن انتخاب نمایید.",
        "kotlin");

    add(764,
        "Producer and Consumer Patterns",
        "این درس به موضوع «Producer and Consumer Patterns» در بخش Channelها و همزمانی می‌پردازد. Channel API، ساخت کانال، send و receive، ظرفیت‌های rendezvous، buffered، conflated و unlimited، بستن و لغو، پیمایش، الگوهای producer-consumer و pipeline، select، Mutex و وضعیت مشترک و thread safety را یاد می‌گیرید.",
        ["Producer and Consumer Patterns: نوع کانال و سیاست ظرفیت آن را بر اساس الگوی تولید و مصرف انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Producer and Consumer Patterns: Channelها برای ارتباط بین coroutineها هستند و close پایان جریان را اعلام می‌کند؛ Mutex از دسترسی همزمان به وضعیت مشترک محافظت می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک producer و consumer با Channel بسازید و با close و for loop آن را جمع‌بندی کنید."],
        "import kotlinx.coroutines.channels.Channel\nimport kotlinx.coroutines.launch\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val channel = Channel<Int>(2)\n    launch {\n        for (i in 1..3) channel.send(i)\n        channel.close()\n    }\n    for (value in channel) println(\"مصرف: $value\")\n}\n// Kotlin lesson 764: Producer and Consumer Patterns",
        "خروجی نمونه:\nمصرف: 1\nمصرف: 2\nمصرف: 3\nنکته: خروجی نمونهٔ درس «Producer and Consumer Patterns» را با کد مقایسه کنید.",
        "تا وقتی Channel لازم نیست از Flow یا ساختارهای بالاتر استفاده کنید؛ برای تغییر وضعیت مشترک Mutex یا ساختار امن انتخاب نمایید.",
        "kotlin");

    add(765,
        "Channel Pipelines",
        "این درس به موضوع «Channel Pipelines» در بخش Channelها و همزمانی می‌پردازد. Channel API، ساخت کانال، send و receive، ظرفیت‌های rendezvous، buffered، conflated و unlimited، بستن و لغو، پیمایش، الگوهای producer-consumer و pipeline، select، Mutex و وضعیت مشترک و thread safety را یاد می‌گیرید.",
        ["Channel Pipelines: نوع کانال و سیاست ظرفیت آن را بر اساس الگوی تولید و مصرف انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Channel Pipelines: Channelها برای ارتباط بین coroutineها هستند و close پایان جریان را اعلام می‌کند؛ Mutex از دسترسی همزمان به وضعیت مشترک محافظت می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک producer و consumer با Channel بسازید و با close و for loop آن را جمع‌بندی کنید."],
        "import kotlinx.coroutines.channels.Channel\nimport kotlinx.coroutines.launch\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val input = Channel<Int>(2)\n    val output = Channel<Int>(2)\n    launch {\n        for (value in input) output.send(value * 2)\n        output.close()\n    }\n    input.send(3)\n    input.send(4)\n    input.close()\n    for (value in output) println(value)\n}\n// Kotlin lesson 765: Channel Pipelines",
        "خروجی نمونه:\n6\n8\nنکته: خروجی نمونهٔ درس «Channel Pipelines» را با کد مقایسه کنید.",
        "تا وقتی Channel لازم نیست از Flow یا ساختارهای بالاتر استفاده کنید؛ برای تغییر وضعیت مشترک Mutex یا ساختار امن انتخاب نمایید.",
        "kotlin");

    add(766,
        "Select Expression",
        "این درس به موضوع «Select Expression» در بخش Channelها و همزمانی می‌پردازد. Channel API، ساخت کانال، send و receive، ظرفیت‌های rendezvous، buffered، conflated و unlimited، بستن و لغو، پیمایش، الگوهای producer-consumer و pipeline، select، Mutex و وضعیت مشترک و thread safety را یاد می‌گیرید.",
        ["Select Expression: نوع کانال و سیاست ظرفیت آن را بر اساس الگوی تولید و مصرف انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Select Expression: Channelها برای ارتباط بین coroutineها هستند و close پایان جریان را اعلام می‌کند؛ Mutex از دسترسی همزمان به وضعیت مشترک محافظت می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک producer و consumer با Channel بسازید و با close و for loop آن را جمع‌بندی کنید."],
        "import kotlinx.coroutines.*\nimport kotlinx.coroutines.channels.*\nimport kotlinx.coroutines.selects.*\n\nfun main() = runBlocking {\n    val fast = Channel<String>(capacity = 1)\n    val slow = Channel<String>(capacity = 1)\n    launch {\n        delay(50)\n        fast.send(\"fast\")\n    }\n    launch {\n        delay(200)\n        slow.send(\"slow\")\n    }\n    val result = select {\n        fast.onReceive { it }\n        slow.onReceive { it }\n    }\n    println(result)\n}\n// Kotlin lesson 766: Select Expression",
        "fast\nنکته: مثال درس «Select Expression» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "تا وقتی Channel لازم نیست از Flow یا ساختارهای بالاتر استفاده کنید؛ برای تغییر وضعیت مشترک Mutex یا ساختار امن انتخاب نمایید.",
        "kotlin");

    add(767,
        "Mutex",
        "این درس به موضوع «Mutex» در بخش Channelها و همزمانی می‌پردازد. Channel API، ساخت کانال، send و receive، ظرفیت‌های rendezvous، buffered، conflated و unlimited، بستن و لغو، پیمایش، الگوهای producer-consumer و pipeline، select، Mutex و وضعیت مشترک و thread safety را یاد می‌گیرید.",
        ["Mutex: نوع کانال و سیاست ظرفیت آن را بر اساس الگوی تولید و مصرف انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Mutex: Channelها برای ارتباط بین coroutineها هستند و close پایان جریان را اعلام می‌کند؛ Mutex از دسترسی همزمان به وضعیت مشترک محافظت می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک producer و consumer با Channel بسازید و با close و for loop آن را جمع‌بندی کنید."],
        "import kotlinx.coroutines.*\nimport kotlinx.coroutines.sync.*\n\nfun main() = runBlocking {\n    val mutex = Mutex()\n    var counter = 0\n    val jobs = (1..100).map {\n        launch(Dispatchers.Default) {\n            repeat(1000) {\n                mutex.withLock {\n                    counter++\n                }\n            }\n        }\n    }\n    jobs.joinAll()\n    println(counter)\n}\n// Kotlin lesson 767: Mutex",
        "100000\nنکته: مثال درس «Mutex» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "تا وقتی Channel لازم نیست از Flow یا ساختارهای بالاتر استفاده کنید؛ برای تغییر وضعیت مشترک Mutex یا ساختار امن انتخاب نمایید.",
        "kotlin");

    add(768,
        "Shared Mutable State",
        "این درس به موضوع «Shared Mutable State» در بخش Channelها و همزمانی می‌پردازد. Channel API، ساخت کانال، send و receive، ظرفیت‌های rendezvous، buffered، conflated و unlimited، بستن و لغو، پیمایش، الگوهای producer-consumer و pipeline، select، Mutex و وضعیت مشترک و thread safety را یاد می‌گیرید.",
        ["Shared Mutable State: نوع کانال و سیاست ظرفیت آن را بر اساس الگوی تولید و مصرف انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Shared Mutable State: Channelها برای ارتباط بین coroutineها هستند و close پایان جریان را اعلام می‌کند؛ Mutex از دسترسی همزمان به وضعیت مشترک محافظت می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک producer و consumer با Channel بسازید و با close و for loop آن را جمع‌بندی کنید."],
        "import kotlinx.coroutines.*\n\nfun main() = runBlocking {\n    var counter = 0\n    val jobs = (1..100).map {\n        launch(Dispatchers.Default) {\n            repeat(1000) {\n                counter++\n            }\n        }\n    }\n    jobs.joinAll()\n    // The exact value may be less than 100000 without synchronization.\n    println(counter > 0)\n}\n// Kotlin lesson 768: Shared Mutable State",
        "true\nنکته: مثال درس «Shared Mutable State» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "تا وقتی Channel لازم نیست از Flow یا ساختارهای بالاتر استفاده کنید؛ برای تغییر وضعیت مشترک Mutex یا ساختار امن انتخاب نمایید.",
        "kotlin");

    add(769,
        "Thread Safety",
        "این درس به موضوع «Thread Safety» در بخش Channelها و همزمانی می‌پردازد. Channel API، ساخت کانال، send و receive، ظرفیت‌های rendezvous، buffered، conflated و unlimited، بستن و لغو، پیمایش، الگوهای producer-consumer و pipeline، select، Mutex و وضعیت مشترک و thread safety را یاد می‌گیرید.",
        ["Thread Safety: نوع کانال و سیاست ظرفیت آن را بر اساس الگوی تولید و مصرف انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Thread Safety: Channelها برای ارتباط بین coroutineها هستند و close پایان جریان را اعلام می‌کند؛ Mutex از دسترسی همزمان به وضعیت مشترک محافظت می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک producer و consumer با Channel بسازید و با close و for loop آن را جمع‌بندی کنید."],
        "import java.util.concurrent.atomic.AtomicInteger\nimport kotlinx.coroutines.*\n\nfun main() = runBlocking {\n    val counter = AtomicInteger(0)\n    val jobs = (1..100).map {\n        launch(Dispatchers.Default) {\n            repeat(1000) {\n                counter.incrementAndGet()\n            }\n        }\n    }\n    jobs.joinAll()\n    println(counter.get())\n}\n// Kotlin lesson 769: Thread Safety",
        "100000\nنکته: مثال درس «Thread Safety» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "تا وقتی Channel لازم نیست از Flow یا ساختارهای بالاتر استفاده کنید؛ برای تغییر وضعیت مشترک Mutex یا ساختار امن انتخاب نمایید.",
        "kotlin");

    add(770,
        "Concurrency Best Practices",
        "این درس به موضوع «Concurrency Best Practices» در بخش Channelها و همزمانی می‌پردازد. Channel API، ساخت کانال، send و receive، ظرفیت‌های rendezvous، buffered، conflated و unlimited، بستن و لغو، پیمایش، الگوهای producer-consumer و pipeline، select، Mutex و وضعیت مشترک و thread safety را یاد می‌گیرید.",
        ["Concurrency Best Practices: نوع کانال و سیاست ظرفیت آن را بر اساس الگوی تولید و مصرف انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Concurrency Best Practices: Channelها برای ارتباط بین coroutineها هستند و close پایان جریان را اعلام می‌کند؛ Mutex از دسترسی همزمان به وضعیت مشترک محافظت می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک producer و consumer با Channel بسازید و با close و for loop آن را جمع‌بندی کنید."],
        "import kotlinx.coroutines.Dispatchers\nimport kotlinx.coroutines.withContext\n\nsuspend fun calculate(values: List<Int>): Int = withContext(Dispatchers.Default) {\n    values.sum()\n}\n\nfun main() = kotlinx.coroutines.runBlocking {\n    println(calculate(listOf(1, 2, 3)))\n}\n// Kotlin lesson 770: Concurrency Best Practices",
        "خروجی نمونه:\n6\nنکته: خروجی نمونهٔ درس «Concurrency Best Practices» را با کد مقایسه کنید.",
        "تا وقتی Channel لازم نیست از Flow یا ساختارهای بالاتر استفاده کنید؛ برای تغییر وضعیت مشترک Mutex یا ساختار امن انتخاب نمایید.",
        "kotlin");

})();
