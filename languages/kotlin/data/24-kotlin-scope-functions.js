(function () {
    const add = kotlinGroup("24. Kotlin Scope Functions");

    add(461,
        "Introduction to Scope Functions",
        "این درس به موضوع «Introduction to Scope Functions» در بخش توابع دامنه (Scope Functions) می‌پردازد. پنج تابع let، run، with، apply و also، تفاوت this و it، مقدار بازگشتی، زنجیره‌سازی، تعامل با null safety، انتخاب و مقایسه آنها و takeIf، takeUnless و repeat را یاد می‌گیرید.",
        ["Introduction to Scope Functions: تابع دامنه مناسب را بر اساس نوع گیرنده و مقدار بازگشتی موردنیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Introduction to Scope Functions: apply مقدار گیرنده و also مقدار گیرنده را برمی‌گرداند؛ let و run نتیجه بلوک را برمی‌گردانند و with گیرنده را به‌عنوان پارامتر می‌گیرد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک شیء را با apply بسازید، با also ثبت کنید و با let روی مقدار nullable کار کنید."],
        "fun main() {\n    val text = \"kotlin\".let { it.uppercase() }\n    println(text)\n}\n// Kotlin lesson 461: Introduction to Scope Functions",
        "خروجی نمونه:\nKOTLIN\nنکته: نتیجهٔ درس «Introduction to Scope Functions» را با خروجی بالا مقایسه کنید.",
        "از زنجیره‌سازی بیش از حد بپرهیزید؛ اگر خوانایی کم می‌شود، کد را به متغیرهای نام‌دار بشکنید.",
        "kotlin");

    add(462,
        "let()",
        "این درس به موضوع «let()» در بخش توابع دامنه (Scope Functions) می‌پردازد. پنج تابع let، run، with، apply و also، تفاوت this و it، مقدار بازگشتی، زنجیره‌سازی، تعامل با null safety، انتخاب و مقایسه آنها و takeIf، takeUnless و repeat را یاد می‌گیرید.",
        ["let(): تابع دامنه مناسب را بر اساس نوع گیرنده و مقدار بازگشتی موردنیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "let(): apply مقدار گیرنده و also مقدار گیرنده را برمی‌گرداند؛ let و run نتیجه بلوک را برمی‌گردانند و with گیرنده را به‌عنوان پارامتر می‌گیرد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک شیء را با apply بسازید، با also ثبت کنید و با let روی مقدار nullable کار کنید."],
        "fun main() {\n    val name: String? = \"Sara\"\n    val length = name?.let { it.length } ?: 0\n    println(length)\n\n    val list = listOf(3, 1, 2)\n    list.let { println(it.sorted()) }\n\n    val message = \"hello\".let { value ->\n        value.uppercase() + \"!\"\n    }\n    println(message)\n}\n// Kotlin lesson 462: let()",
        "4\n[1, 2, 3]\nHELLO!\nنکته: مثال درس «let()» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "از زنجیره‌سازی بیش از حد بپرهیزید؛ اگر خوانایی کم می‌شود، کد را به متغیرهای نام‌دار بشکنید.",
        "kotlin");

    add(463,
        "run()",
        "این درس به موضوع «run()» در بخش توابع دامنه (Scope Functions) می‌پردازد. پنج تابع let، run، with، apply و also، تفاوت this و it، مقدار بازگشتی، زنجیره‌سازی، تعامل با null safety، انتخاب و مقایسه آنها و takeIf، takeUnless و repeat را یاد می‌گیرید.",
        ["run(): تابع دامنه مناسب را بر اساس نوع گیرنده و مقدار بازگشتی موردنیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "run(): apply مقدار گیرنده و also مقدار گیرنده را برمی‌گرداند؛ let و run نتیجه بلوک را برمی‌گردانند و with گیرنده را به‌عنوان پارامتر می‌گیرد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک شیء را با apply بسازید، با also ثبت کنید و با let روی مقدار nullable کار کنید."],
        "fun main() {\n    val text = \"kotlin\".run {\n        val size = length\n        \"$this:$size\"\n    }\n    println(text)\n\n    val total = run {\n        val a = 10\n        val b = 20\n        a + b\n    }\n    println(total)\n}\n// Kotlin lesson 463: run()",
        "kotlin:6\n30\nنکته: مثال درس «run()» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "از زنجیره‌سازی بیش از حد بپرهیزید؛ اگر خوانایی کم می‌شود، کد را به متغیرهای نام‌دار بشکنید.",
        "kotlin");

    add(464,
        "with()",
        "این درس به موضوع «with()» در بخش توابع دامنه (Scope Functions) می‌پردازد. پنج تابع let، run، with، apply و also، تفاوت this و it، مقدار بازگشتی، زنجیره‌سازی، تعامل با null safety، انتخاب و مقایسه آنها و takeIf، takeUnless و repeat را یاد می‌گیرید.",
        ["with(): تابع دامنه مناسب را بر اساس نوع گیرنده و مقدار بازگشتی موردنیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "with(): apply مقدار گیرنده و also مقدار گیرنده را برمی‌گرداند؛ let و run نتیجه بلوک را برمی‌گردانند و with گیرنده را به‌عنوان پارامتر می‌گیرد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک شیء را با apply بسازید، با also ثبت کنید و با let روی مقدار nullable کار کنید."],
        "data class User(val firstName: String, val lastName: String, val age: Int)\n\nfun main() {\n    val user = User(\"Sara\", \"Ahmadi\", 25)\n    val summary = with(user) {\n        \"$firstName $lastName ($age)\"\n    }\n    println(summary)\n}\n// Kotlin lesson 464: with()",
        "Sara Ahmadi (25)\nنکته: مثال درس «with()» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "از زنجیره‌سازی بیش از حد بپرهیزید؛ اگر خوانایی کم می‌شود، کد را به متغیرهای نام‌دار بشکنید.",
        "kotlin");

    add(465,
        "apply()",
        "این درس به موضوع «apply()» در بخش توابع دامنه (Scope Functions) می‌پردازد. پنج تابع let، run، with، apply و also، تفاوت this و it، مقدار بازگشتی، زنجیره‌سازی، تعامل با null safety، انتخاب و مقایسه آنها و takeIf، takeUnless و repeat را یاد می‌گیرید.",
        ["apply(): تابع دامنه مناسب را بر اساس نوع گیرنده و مقدار بازگشتی موردنیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "apply(): apply مقدار گیرنده و also مقدار گیرنده را برمی‌گرداند؛ let و run نتیجه بلوک را برمی‌گردانند و with گیرنده را به‌عنوان پارامتر می‌گیرد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک شیء را با apply بسازید، با also ثبت کنید و با let روی مقدار nullable کار کنید."],
        "class Dialog {\n    var title = \"\"\n    var width = 0\n    var resizable = false\n    override fun toString(): String = \"$title ($width) resizable=$resizable\"\n}\n\nfun main() {\n    val dialog = Dialog().apply {\n        title = \"Settings\"\n        width = 400\n        resizable = true\n    }\n    println(dialog)\n}\n// Kotlin lesson 465: apply()",
        "Settings (400) resizable=true\nنکته: مثال درس «apply()» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "از زنجیره‌سازی بیش از حد بپرهیزید؛ اگر خوانایی کم می‌شود، کد را به متغیرهای نام‌دار بشکنید.",
        "kotlin");

    add(466,
        "also()",
        "این درس به موضوع «also()» در بخش توابع دامنه (Scope Functions) می‌پردازد. پنج تابع let، run، with، apply و also، تفاوت this و it، مقدار بازگشتی، زنجیره‌سازی، تعامل با null safety، انتخاب و مقایسه آنها و takeIf، takeUnless و repeat را یاد می‌گیرید.",
        ["also(): تابع دامنه مناسب را بر اساس نوع گیرنده و مقدار بازگشتی موردنیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "also(): apply مقدار گیرنده و also مقدار گیرنده را برمی‌گرداند؛ let و run نتیجه بلوک را برمی‌گردانند و with گیرنده را به‌عنوان پارامتر می‌گیرد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک شیء را با apply بسازید، با also ثبت کنید و با let روی مقدار nullable کار کنید."],
        "fun main() {\n    val numbers = mutableListOf(3, 1, 2)\n        .also { println(\"before: $it\") }\n        .apply { sort() }\n        .also { println(\"after: $it\") }\n    println(numbers)\n}\n// Kotlin lesson 466: also()",
        "before: [3, 1, 2]\nafter: [1, 2, 3]\n[1, 2, 3]\nنکته: مثال درس «also()» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "از زنجیره‌سازی بیش از حد بپرهیزید؛ اگر خوانایی کم می‌شود، کد را به متغیرهای نام‌دار بشکنید.",
        "kotlin");

    add(467,
        "Scope Function Receivers",
        "این درس به موضوع «Scope Function Receivers» در بخش توابع دامنه (Scope Functions) می‌پردازد. پنج تابع let، run، with، apply و also، تفاوت this و it، مقدار بازگشتی، زنجیره‌سازی، تعامل با null safety، انتخاب و مقایسه آنها و takeIf، takeUnless و repeat را یاد می‌گیرید.",
        ["Scope Function Receivers: تابع دامنه مناسب را بر اساس نوع گیرنده و مقدار بازگشتی موردنیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Scope Function Receivers: apply مقدار گیرنده و also مقدار گیرنده را برمی‌گرداند؛ let و run نتیجه بلوک را برمی‌گردانند و with گیرنده را به‌عنوان پارامتر می‌گیرد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک شیء را با apply بسازید، با also ثبت کنید و با let روی مقدار nullable کار کنید."],
        "fun main() {\n    val result = \"سلام\".let { receiver -> receiver.length }\n    val builder = StringBuilder().apply { append(\"کاتلین\") }\n    println(result)\n    println(builder.toString())\n}\n// Kotlin lesson 467: Scope Function Receivers",
        "خروجی نمونه:\n4\nکاتلین\nنکته: نتیجهٔ درس «Scope Function Receivers» را با خروجی بالا مقایسه کنید.",
        "از زنجیره‌سازی بیش از حد بپرهیزید؛ اگر خوانایی کم می‌شود، کد را به متغیرهای نام‌دار بشکنید.",
        "kotlin");

    add(468,
        "Context Objects",
        "این درس به موضوع «Context Objects» در بخش توابع دامنه (Scope Functions) می‌پردازد. پنج تابع let، run، with، apply و also، تفاوت this و it، مقدار بازگشتی، زنجیره‌سازی، تعامل با null safety، انتخاب و مقایسه آنها و takeIf، takeUnless و repeat را یاد می‌گیرید.",
        ["Context Objects: تابع دامنه مناسب را بر اساس نوع گیرنده و مقدار بازگشتی موردنیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Context Objects: apply مقدار گیرنده و also مقدار گیرنده را برمی‌گرداند؛ let و run نتیجه بلوک را برمی‌گردانند و with گیرنده را به‌عنوان پارامتر می‌گیرد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک شیء را با apply بسازید، با also ثبت کنید و با let روی مقدار nullable کار کنید."],
        "data class User(val name: String, var age: Int)\n\nfun main() {\n    val user = User(\"سارا\", 20).apply { age = 21 }\n    println(user)\n}\n// Kotlin lesson 468: Context Objects",
        "خروجی نمونه:\nUser(name=سارا, age=21)\nنکته: نتیجهٔ درس «Context Objects» را با خروجی بالا مقایسه کنید.",
        "از زنجیره‌سازی بیش از حد بپرهیزید؛ اگر خوانایی کم می‌شود، کد را به متغیرهای نام‌دار بشکنید.",
        "kotlin");

    add(469,
        "this vs it",
        "این درس به موضوع «this vs it» در بخش توابع دامنه (Scope Functions) می‌پردازد. پنج تابع let، run، with، apply و also، تفاوت this و it، مقدار بازگشتی، زنجیره‌سازی، تعامل با null safety، انتخاب و مقایسه آنها و takeIf، takeUnless و repeat را یاد می‌گیرید.",
        ["this vs it: تابع دامنه مناسب را بر اساس نوع گیرنده و مقدار بازگشتی موردنیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "this vs it: apply مقدار گیرنده و also مقدار گیرنده را برمی‌گرداند؛ let و run نتیجه بلوک را برمی‌گردانند و with گیرنده را به‌عنوان پارامتر می‌گیرد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک شیء را با apply بسازید، با also ثبت کنید و با let روی مقدار nullable کار کنید."],
        "fun main() {\n    val withIt = listOf(1, 2).let { it.sum() }\n    val withThis = mutableListOf<Int>().apply { add(3); add(4) }\n    println(withIt)\n    println(withThis)\n}\n// Kotlin lesson 469: this vs it",
        "خروجی نمونه:\n3\n[3, 4]\nنکته: نتیجهٔ درس «this vs it» را با خروجی بالا مقایسه کنید.",
        "از زنجیره‌سازی بیش از حد بپرهیزید؛ اگر خوانایی کم می‌شود، کد را به متغیرهای نام‌دار بشکنید.",
        "kotlin");

    add(470,
        "Scope Function Return Values",
        "این درس به موضوع «Scope Function Return Values» در بخش توابع دامنه (Scope Functions) می‌پردازد. پنج تابع let، run، with، apply و also، تفاوت this و it، مقدار بازگشتی، زنجیره‌سازی، تعامل با null safety، انتخاب و مقایسه آنها و takeIf، takeUnless و repeat را یاد می‌گیرید.",
        ["Scope Function Return Values: تابع دامنه مناسب را بر اساس نوع گیرنده و مقدار بازگشتی موردنیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Scope Function Return Values: apply مقدار گیرنده و also مقدار گیرنده را برمی‌گرداند؛ let و run نتیجه بلوک را برمی‌گردانند و with گیرنده را به‌عنوان پارامتر می‌گیرد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک شیء را با apply بسازید، با also ثبت کنید و با let روی مقدار nullable کار کنید."],
        "fun main() {\n    val value = \"10\".let { it.toInt() * 2 }\n    println(value)\n\n    val list = mutableListOf<Int>().apply { addAll(listOf(1, 2)) }\n    println(list)\n\n    val result = listOf(1, 2, 3).also { println(\"size=\" + it.size) }\n        .map { it * 10 }\n    println(result)\n}\n// Kotlin lesson 470: Scope Function Return Values",
        "20\n[1, 2]\nsize=3\n[10, 20, 30]\nنکته: مثال درس «Scope Function Return Values» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "از زنجیره‌سازی بیش از حد بپرهیزید؛ اگر خوانایی کم می‌شود، کد را به متغیرهای نام‌دار بشکنید.",
        "kotlin");

    add(471,
        "Scope Function Chaining",
        "این درس به موضوع «Scope Function Chaining» در بخش توابع دامنه (Scope Functions) می‌پردازد. پنج تابع let، run، with، apply و also، تفاوت this و it، مقدار بازگشتی، زنجیره‌سازی، تعامل با null safety، انتخاب و مقایسه آنها و takeIf، takeUnless و repeat را یاد می‌گیرید.",
        ["Scope Function Chaining: تابع دامنه مناسب را بر اساس نوع گیرنده و مقدار بازگشتی موردنیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Scope Function Chaining: apply مقدار گیرنده و also مقدار گیرنده را برمی‌گرداند؛ let و run نتیجه بلوک را برمی‌گردانند و with گیرنده را به‌عنوان پارامتر می‌گیرد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک شیء را با apply بسازید، با also ثبت کنید و با let روی مقدار nullable کار کنید."],
        "fun main() {\n    val result = \"  kotlin  \"\n        .trim()\n        .let { it.uppercase() }\n        .also { println(\"میانی: $it\") }\n    println(result)\n}\n// Kotlin lesson 471: Scope Function Chaining",
        "خروجی نمونه:\nمیانی: KOTLIN\nKOTLIN\nنکته: نتیجهٔ درس «Scope Function Chaining» را با خروجی بالا مقایسه کنید.",
        "از زنجیره‌سازی بیش از حد بپرهیزید؛ اگر خوانایی کم می‌شود، کد را به متغیرهای نام‌دار بشکنید.",
        "kotlin");

    add(472,
        "Scope Functions and Null Safety",
        "این درس به موضوع «Scope Functions and Null Safety» در بخش توابع دامنه (Scope Functions) می‌پردازد. پنج تابع let، run، with، apply و also، تفاوت this و it، مقدار بازگشتی، زنجیره‌سازی، تعامل با null safety، انتخاب و مقایسه آنها و takeIf، takeUnless و repeat را یاد می‌گیرید.",
        ["Scope Functions and Null Safety: تابع دامنه مناسب را بر اساس نوع گیرنده و مقدار بازگشتی موردنیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Scope Functions and Null Safety: apply مقدار گیرنده و also مقدار گیرنده را برمی‌گرداند؛ let و run نتیجه بلوک را برمی‌گردانند و with گیرنده را به‌عنوان پارامتر می‌گیرد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک شیء را با apply بسازید، با also ثبت کنید و با let روی مقدار nullable کار کنید."],
        "fun main() {\n    val name: String? = null\n    val length = name?.let { it.length }\n    println(length)\n}\n// Kotlin lesson 472: Scope Functions and Null Safety",
        "خروجی نمونه:\nnull\nنکته: نتیجهٔ درس «Scope Functions and Null Safety» را با خروجی بالا مقایسه کنید.",
        "از زنجیره‌سازی بیش از حد بپرهیزید؛ اگر خوانایی کم می‌شود، کد را به متغیرهای نام‌دار بشکنید.",
        "kotlin");

    add(473,
        "Scope Functions Comparison",
        "این درس به موضوع «Scope Functions Comparison» در بخش توابع دامنه (Scope Functions) می‌پردازد. پنج تابع let، run، with، apply و also، تفاوت this و it، مقدار بازگشتی، زنجیره‌سازی، تعامل با null safety، انتخاب و مقایسه آنها و takeIf، takeUnless و repeat را یاد می‌گیرید.",
        ["Scope Functions Comparison: تابع دامنه مناسب را بر اساس نوع گیرنده و مقدار بازگشتی موردنیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Scope Functions Comparison: apply مقدار گیرنده و also مقدار گیرنده را برمی‌گرداند؛ let و run نتیجه بلوک را برمی‌گردانند و with گیرنده را به‌عنوان پارامتر می‌گیرد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک شیء را با apply بسازید، با also ثبت کنید و با let روی مقدار nullable کار کنید."],
        "fun main() {\n    val text = \"abc\"\n    println(text.let { it + \"!\" })\n    println(text.also { println(\"also: $it\") }.length)\n}\n// Kotlin lesson 473: Scope Functions Comparison",
        "خروجی نمونه:\nabc!\nalso: abc\n3\nنکته: نتیجهٔ درس «Scope Functions Comparison» را با خروجی بالا مقایسه کنید.",
        "از زنجیره‌سازی بیش از حد بپرهیزید؛ اگر خوانایی کم می‌شود، کد را به متغیرهای نام‌دار بشکنید.",
        "kotlin");

    add(474,
        "Choosing the Right Scope Function",
        "این درس به موضوع «Choosing the Right Scope Function» در بخش توابع دامنه (Scope Functions) می‌پردازد. پنج تابع let، run، with، apply و also، تفاوت this و it، مقدار بازگشتی، زنجیره‌سازی، تعامل با null safety، انتخاب و مقایسه آنها و takeIf، takeUnless و repeat را یاد می‌گیرید.",
        ["Choosing the Right Scope Function: تابع دامنه مناسب را بر اساس نوع گیرنده و مقدار بازگشتی موردنیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Choosing the Right Scope Function: apply مقدار گیرنده و also مقدار گیرنده را برمی‌گرداند؛ let و run نتیجه بلوک را برمی‌گردانند و with گیرنده را به‌عنوان پارامتر می‌گیرد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک شیء را با apply بسازید، با also ثبت کنید و با let روی مقدار nullable کار کنید."],
        "fun main() {\n    val list = mutableListOf<Int>()\n    list.apply { add(1); add(2) }\n    val doubled = list.map { it * 2 }\n    println(doubled)\n}\n// Kotlin lesson 474: Choosing the Right Scope Function",
        "خروجی نمونه:\n[2, 4]\nنکته: نتیجهٔ درس «Choosing the Right Scope Function» را با خروجی بالا مقایسه کنید.",
        "از زنجیره‌سازی بیش از حد بپرهیزید؛ اگر خوانایی کم می‌شود، کد را به متغیرهای نام‌دار بشکنید.",
        "kotlin");

    add(475,
        "Nested Scope Functions",
        "این درس به موضوع «Nested Scope Functions» در بخش توابع دامنه (Scope Functions) می‌پردازد. پنج تابع let، run، with، apply و also، تفاوت this و it، مقدار بازگشتی، زنجیره‌سازی، تعامل با null safety، انتخاب و مقایسه آنها و takeIf، takeUnless و repeat را یاد می‌گیرید.",
        ["Nested Scope Functions: تابع دامنه مناسب را بر اساس نوع گیرنده و مقدار بازگشتی موردنیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Nested Scope Functions: apply مقدار گیرنده و also مقدار گیرنده را برمی‌گرداند؛ let و run نتیجه بلوک را برمی‌گردانند و with گیرنده را به‌عنوان پارامتر می‌گیرد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک شیء را با apply بسازید، با also ثبت کنید و با let روی مقدار nullable کار کنید."],
        "fun main() {\n    val result = \"  hello  \".let { outer ->\n        outer.trim().also { inner -> println(\"داخلی: $inner\") }\n    }\n    println(result)\n}\n// Kotlin lesson 475: Nested Scope Functions",
        "خروجی نمونه:\nداخلی: hello\nhello\nنکته: نتیجهٔ درس «Nested Scope Functions» را با خروجی بالا مقایسه کنید.",
        "از زنجیره‌سازی بیش از حد بپرهیزید؛ اگر خوانایی کم می‌شود، کد را به متغیرهای نام‌دار بشکنید.",
        "kotlin");

    add(476,
        "Scope Function Best Practices",
        "این درس به موضوع «Scope Function Best Practices» در بخش توابع دامنه (Scope Functions) می‌پردازد. پنج تابع let، run، with، apply و also، تفاوت this و it، مقدار بازگشتی، زنجیره‌سازی، تعامل با null safety، انتخاب و مقایسه آنها و takeIf، takeUnless و repeat را یاد می‌گیرید.",
        ["Scope Function Best Practices: تابع دامنه مناسب را بر اساس نوع گیرنده و مقدار بازگشتی موردنیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Scope Function Best Practices: apply مقدار گیرنده و also مقدار گیرنده را برمی‌گرداند؛ let و run نتیجه بلوک را برمی‌گردانند و with گیرنده را به‌عنوان پارامتر می‌گیرد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک شیء را با apply بسازید، با also ثبت کنید و با let روی مقدار nullable کار کنید."],
        "data class Account(var balance: Int)\n\nfun main() {\n    val account = Account(100).apply { balance += 50 }\n    val status = account.also { println(\"موجودی: ${it.balance}\") }\n        .let { if (it.balance > 0) \"فعال\" else \"بدهکار\" }\n    println(status)\n}\n// Kotlin lesson 476: Scope Function Best Practices",
        "خروجی نمونه:\nموجودی: 150\nفعال\nنکته: نتیجهٔ درس «Scope Function Best Practices» را با خروجی بالا مقایسه کنید.",
        "از زنجیره‌سازی بیش از حد بپرهیزید؛ اگر خوانایی کم می‌شود، کد را به متغیرهای نام‌دار بشکنید.",
        "kotlin");

    add(477,
        "takeIf()",
        "این درس به موضوع «takeIf()» در بخش توابع دامنه (Scope Functions) می‌پردازد. پنج تابع let، run، with، apply و also، تفاوت this و it، مقدار بازگشتی، زنجیره‌سازی، تعامل با null safety، انتخاب و مقایسه آنها و takeIf، takeUnless و repeat را یاد می‌گیرید.",
        ["takeIf(): تابع دامنه مناسب را بر اساس نوع گیرنده و مقدار بازگشتی موردنیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "takeIf(): apply مقدار گیرنده و also مقدار گیرنده را برمی‌گرداند؛ let و run نتیجه بلوک را برمی‌گردانند و with گیرنده را به‌عنوان پارامتر می‌گیرد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک شیء را با apply بسازید، با also ثبت کنید و با let روی مقدار nullable کار کنید."],
        "fun main() {\n    val text = \"Kotlin\"\n    val longText = text.takeIf { it.length > 3 }\n    val shortText = text.takeIf { it.length > 10 }\n    println(longText)\n    println(shortText)\n    val upper = text.takeIf { it.isNotEmpty() }?.uppercase() ?: \"EMPTY\"\n    println(upper)\n}\n// Kotlin lesson 477: takeIf()",
        "Kotlin\nnull\nKOTLIN\nنکته: مثال درس «takeIf()» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "از زنجیره‌سازی بیش از حد بپرهیزید؛ اگر خوانایی کم می‌شود، کد را به متغیرهای نام‌دار بشکنید.",
        "kotlin");

    add(478,
        "takeUnless()",
        "این درس به موضوع «takeUnless()» در بخش توابع دامنه (Scope Functions) می‌پردازد. پنج تابع let، run، with، apply و also، تفاوت this و it، مقدار بازگشتی، زنجیره‌سازی، تعامل با null safety، انتخاب و مقایسه آنها و takeIf، takeUnless و repeat را یاد می‌گیرید.",
        ["takeUnless(): تابع دامنه مناسب را بر اساس نوع گیرنده و مقدار بازگشتی موردنیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "takeUnless(): apply مقدار گیرنده و also مقدار گیرنده را برمی‌گرداند؛ let و run نتیجه بلوک را برمی‌گردانند و with گیرنده را به‌عنوان پارامتر می‌گیرد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک شیء را با apply بسازید، با also ثبت کنید و با let روی مقدار nullable کار کنید."],
        "fun main() {\n    val value = 5\n    val nonZero = value.takeUnless { it == 0 }\n    println(nonZero)\n    println(value.takeUnless { it > 10 })\n    println(value.takeUnless { it > 0 })\n}\n// Kotlin lesson 478: takeUnless()",
        "5\n5\nnull\nنکته: مثال درس «takeUnless()» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "از زنجیره‌سازی بیش از حد بپرهیزید؛ اگر خوانایی کم می‌شود، کد را به متغیرهای نام‌دار بشکنید.",
        "kotlin");

    add(479,
        "repeat()",
        "این درس به موضوع «repeat()» در بخش توابع دامنه (Scope Functions) می‌پردازد. پنج تابع let، run، with، apply و also، تفاوت this و it، مقدار بازگشتی، زنجیره‌سازی، تعامل با null safety، انتخاب و مقایسه آنها و takeIf، takeUnless و repeat را یاد می‌گیرید.",
        ["repeat(): تابع دامنه مناسب را بر اساس نوع گیرنده و مقدار بازگشتی موردنیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "repeat(): apply مقدار گیرنده و also مقدار گیرنده را برمی‌گرداند؛ let و run نتیجه بلوک را برمی‌گردانند و with گیرنده را به‌عنوان پارامتر می‌گیرد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک شیء را با apply بسازید، با also ثبت کنید و با let روی مقدار nullable کار کنید."],
        "fun main() {\n    repeat(3) { index ->\n        println(\"$index: Hello\")\n    }\n    repeat(0) {\n        println(\"not printed\")\n    }\n    var count = 0\n    repeat(4) { count += it }\n    println(count)\n}\n// Kotlin lesson 479: repeat()",
        "0: Hello\n1: Hello\n2: Hello\n6\nنکته: مثال درس «repeat()» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "از زنجیره‌سازی بیش از حد بپرهیزید؛ اگر خوانایی کم می‌شود، کد را به متغیرهای نام‌دار بشکنید.",
        "kotlin");

    add(480,
        "Scope Function Use Cases",
        "این درس به موضوع «Scope Function Use Cases» در بخش توابع دامنه (Scope Functions) می‌پردازد. پنج تابع let، run، with، apply و also، تفاوت this و it، مقدار بازگشتی، زنجیره‌سازی، تعامل با null safety، انتخاب و مقایسه آنها و takeIf، takeUnless و repeat را یاد می‌گیرید.",
        ["Scope Function Use Cases: تابع دامنه مناسب را بر اساس نوع گیرنده و مقدار بازگشتی موردنیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Scope Function Use Cases: apply مقدار گیرنده و also مقدار گیرنده را برمی‌گرداند؛ let و run نتیجه بلوک را برمی‌گردانند و with گیرنده را به‌عنوان پارامتر می‌گیرد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک شیء را با apply بسازید، با also ثبت کنید و با let روی مقدار nullable کار کنید."],
        "fun main() {\n    val numbers = mutableListOf(3, 1, 2)\n    numbers.apply { sort() }.also { println(\"مرتب‌شده: $it\") }\n    val even = numbers.takeIf { it.first() == 1 }?.filter { it % 2 == 0 }\n    println(even)\n}\n// Kotlin lesson 480: Scope Function Use Cases",
        "خروجی نمونه:\nمرتب‌شده: [1, 2, 3]\n[2]\nنکته: نتیجهٔ درس «Scope Function Use Cases» را با خروجی بالا مقایسه کنید.",
        "از زنجیره‌سازی بیش از حد بپرهیزید؛ اگر خوانایی کم می‌شود، کد را به متغیرهای نام‌دار بشکنید.",
        "kotlin");

})();
