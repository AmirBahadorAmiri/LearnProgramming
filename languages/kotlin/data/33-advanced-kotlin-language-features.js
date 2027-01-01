(function () {
    const add = kotlinGroup("33. Advanced Kotlin Language Features");

    add(661,
        "Type Aliases",
        "این درس به موضوع «Type Aliases» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. type alias و جنریک و تابعی، inline و reified، contractها، APIهای آزمایشی، context parameterها و receiverهای مفهومی، builderهای ایمن نوع، SAM conversion، data object و مفاهیم تطبیق الگو را مرور می‌کنید.",
        ["Type Aliases: ویژگی موردنظر را با توجه به پایداری آن و نیاز به opt-in پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Type Aliases: قابلیت‌های experimental ممکن است تغییر کنند و نیاز به @OptIn یا پرچم کامپایلر دارند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک type alias، تابع inline reified و DSL کوچک با builder بنویسید و خروجی آن را آزمایش کنید."],
        "typealias UserId = Int\n\ndata class User(val id: UserId, val name: String)\n\nfun loadUser(id: UserId): User = User(id, \"Sara\")\n\nfun main() {\n    val user = loadUser(10)\n    println(user)\n}\n// Kotlin lesson 661: Type Aliases",
        "User(id=10, name=Sara)\nنکته: مثال درس «Type Aliases» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "ویژگی‌های آزمایشی را در کد تولیدی فقط با بررسی نسخه و ثبت تصمیم به کار ببرید.",
        "kotlin");

    add(662,
        "Generic Type Aliases",
        "این درس به موضوع «Generic Type Aliases» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. type alias و جنریک و تابعی، inline و reified، contractها، APIهای آزمایشی، context parameterها و receiverهای مفهومی، builderهای ایمن نوع، SAM conversion، data object و مفاهیم تطبیق الگو را مرور می‌کنید.",
        ["Generic Type Aliases: ویژگی موردنظر را با توجه به پایداری آن و نیاز به opt-in پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Generic Type Aliases: قابلیت‌های experimental ممکن است تغییر کنند و نیاز به @OptIn یا پرچم کامپایلر دارند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک type alias، تابع inline reified و DSL کوچک با builder بنویسید و خروجی آن را آزمایش کنید."],
        "typealias Lookup<K, V> = Map<K, List<V>>\n\nfun main() {\n    val index: Lookup<String, Int> = mapOf(\"الف\" to listOf(1, 2))\n    println(index)\n}\n// Kotlin lesson 662: Generic Type Aliases",
        "خروجی نمونه:\n{الف=[1, 2]}\nنکته: خروجی نمونهٔ درس «Generic Type Aliases» را با کد مقایسه کنید.",
        "ویژگی‌های آزمایشی را در کد تولیدی فقط با بررسی نسخه و ثبت تصمیم به کار ببرید.",
        "kotlin");

    add(663,
        "Function Type Aliases",
        "این درس به موضوع «Function Type Aliases» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. type alias و جنریک و تابعی، inline و reified، contractها، APIهای آزمایشی، context parameterها و receiverهای مفهومی، builderهای ایمن نوع، SAM conversion، data object و مفاهیم تطبیق الگو را مرور می‌کنید.",
        ["Function Type Aliases: ویژگی موردنظر را با توجه به پایداری آن و نیاز به opt-in پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Function Type Aliases: قابلیت‌های experimental ممکن است تغییر کنند و نیاز به @OptIn یا پرچم کامپایلر دارند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک type alias، تابع inline reified و DSL کوچک با builder بنویسید و خروجی آن را آزمایش کنید."],
        "typealias Validator = (String) -> Boolean\n\nval notEmpty: Validator = { it.isNotBlank() }\n\nfun main() {\n    println(notEmpty(\"متن\"))\n    println(notEmpty(\"  \"))\n}\n// Kotlin lesson 663: Function Type Aliases",
        "خروجی نمونه:\ntrue\nfalse\nنکته: خروجی نمونهٔ درس «Function Type Aliases» را با کد مقایسه کنید.",
        "ویژگی‌های آزمایشی را در کد تولیدی فقط با بررسی نسخه و ثبت تصمیم به کار ببرید.",
        "kotlin");

    add(664,
        "Inline Functions",
        "این درس به موضوع «Inline Functions» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. type alias و جنریک و تابعی، inline و reified، contractها، APIهای آزمایشی، context parameterها و receiverهای مفهومی، builderهای ایمن نوع، SAM conversion، data object و مفاهیم تطبیق الگو را مرور می‌کنید.",
        ["Inline Functions: ویژگی موردنظر را با توجه به پایداری آن و نیاز به opt-in پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Inline Functions: قابلیت‌های experimental ممکن است تغییر کنند و نیاز به @OptIn یا پرچم کامپایلر دارند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک type alias، تابع inline reified و DSL کوچک با builder بنویسید و خروجی آن را آزمایش کنید."],
        "inline fun runTwice(action: () -> Unit) {\n    action()\n    action()\n}\n\nfun main() {\n    runTwice {\n        println(\"Hello\")\n    }\n}\n// Kotlin lesson 664: Inline Functions",
        "Hello\nHello\nنکته: مثال درس «Inline Functions» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "ویژگی‌های آزمایشی را در کد تولیدی فقط با بررسی نسخه و ثبت تصمیم به کار ببرید.",
        "kotlin");

    add(665,
        "Reified Generics",
        "این درس به موضوع «Reified Generics» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. type alias و جنریک و تابعی، inline و reified، contractها، APIهای آزمایشی، context parameterها و receiverهای مفهومی، builderهای ایمن نوع، SAM conversion، data object و مفاهیم تطبیق الگو را مرور می‌کنید.",
        ["Reified Generics: ویژگی موردنظر را با توجه به پایداری آن و نیاز به opt-in پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Reified Generics: قابلیت‌های experimental ممکن است تغییر کنند و نیاز به @OptIn یا پرچم کامپایلر دارند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک type alias، تابع inline reified و DSL کوچک با builder بنویسید و خروجی آن را آزمایش کنید."],
        "inline fun <reified T> isType(value: Any): Boolean = value is T\n\nfun main() {\n    println(isType<String>(\"سلام\"))\n    println(isType<Int>(\"سلام\"))\n}\n// Kotlin lesson 665: Reified Generics",
        "خروجی نمونه:\ntrue\nfalse\nنکته: خروجی نمونهٔ درس «Reified Generics» را با کد مقایسه کنید.",
        "ویژگی‌های آزمایشی را در کد تولیدی فقط با بررسی نسخه و ثبت تصمیم به کار ببرید.",
        "kotlin");

    add(666,
        "Contracts",
        "این درس به موضوع «Contracts» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. type alias و جنریک و تابعی، inline و reified، contractها، APIهای آزمایشی، context parameterها و receiverهای مفهومی، builderهای ایمن نوع، SAM conversion، data object و مفاهیم تطبیق الگو را مرور می‌کنید.",
        ["Contracts: ویژگی موردنظر را با توجه به پایداری آن و نیاز به opt-in پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Contracts: قابلیت‌های experimental ممکن است تغییر کنند و نیاز به @OptIn یا پرچم کامپایلر دارند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک type alias، تابع inline reified و DSL کوچک با builder بنویسید و خروجی آن را آزمایش کنید."],
        "import kotlin.contracts.ExperimentalContracts\nimport kotlin.contracts.contract\n\n@OptIn(ExperimentalContracts::class)\nfun isPresent(value: String?): Boolean {\n    contract {\n        returns(true) implies (value != null)\n    }\n    return !value.isNullOrEmpty()\n}\n\nfun main() {\n    val text: String? = \"Hi\"\n    if (isPresent(text)) {\n        println(text.length)\n    }\n}\n// Kotlin lesson 666: Contracts",
        "2\nنکته: مثال درس «Contracts» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "ویژگی‌های آزمایشی را در کد تولیدی فقط با بررسی نسخه و ثبت تصمیم به کار ببرید.",
        "kotlin");

    add(667,
        "Contract Effects",
        "این درس به موضوع «Contract Effects» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. type alias و جنریک و تابعی، inline و reified، contractها، APIهای آزمایشی، context parameterها و receiverهای مفهومی، builderهای ایمن نوع، SAM conversion، data object و مفاهیم تطبیق الگو را مرور می‌کنید.",
        ["Contract Effects: ویژگی موردنظر را با توجه به پایداری آن و نیاز به opt-in پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Contract Effects: قابلیت‌های experimental ممکن است تغییر کنند و نیاز به @OptIn یا پرچم کامپایلر دارند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک type alias، تابع inline reified و DSL کوچک با builder بنویسید و خروجی آن را آزمایش کنید."],
        "import kotlin.contracts.ExperimentalContracts\nimport kotlin.contracts.contract\n\n@OptIn(ExperimentalContracts::class)\nfun requireText(value: String?): Boolean {\n    contract { returns(true) implies (value != null) }\n    return value != null\n}\n\nfun main() {\n    val input: String? = \"سلام\"\n    if (requireText(input)) {\n        println(input.length)\n    }\n}\n// Kotlin lesson 667: Contract Effects",
        "خروجی نمونه:\n4\nنکته: خروجی نمونهٔ درس «Contract Effects» را با کد مقایسه کنید.",
        "ویژگی‌های آزمایشی را در کد تولیدی فقط با بررسی نسخه و ثبت تصمیم به کار ببرید.",
        "kotlin");

    add(668,
        "Experimental APIs",
        "این درس به موضوع «Experimental APIs» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. type alias و جنریک و تابعی، inline و reified، contractها، APIهای آزمایشی، context parameterها و receiverهای مفهومی، builderهای ایمن نوع، SAM conversion، data object و مفاهیم تطبیق الگو را مرور می‌کنید.",
        ["Experimental APIs: ویژگی موردنظر را با توجه به پایداری آن و نیاز به opt-in پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Experimental APIs: قابلیت‌های experimental ممکن است تغییر کنند و نیاز به @OptIn یا پرچم کامپایلر دارند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک type alias، تابع inline reified و DSL کوچک با builder بنویسید و خروجی آن را آزمایش کنید."],
        "@RequiresOptIn(\"این API آزمایشی است\")\nannotation class ExperimentalApi\n\n@ExperimentalApi\nfun newFeature() = \"قابلیت آزمایشی\"\n\n@OptIn(ExperimentalApi::class)\nfun main() {\n    println(newFeature())\n}\n// Kotlin lesson 668: Experimental APIs",
        "خروجی نمونه:\nقابلیت آزمایشی\nنکته: خروجی نمونهٔ درس «Experimental APIs» را با کد مقایسه کنید.",
        "ویژگی‌های آزمایشی را در کد تولیدی فقط با بررسی نسخه و ثبت تصمیم به کار ببرید.",
        "kotlin");

    add(669,
        "Context Parameters",
        "این درس به موضوع «Context Parameters» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. type alias و جنریک و تابعی، inline و reified، contractها، APIهای آزمایشی، context parameterها و receiverهای مفهومی، builderهای ایمن نوع، SAM conversion، data object و مفاهیم تطبیق الگو را مرور می‌کنید.",
        ["Context Parameters: ویژگی موردنظر را با توجه به پایداری آن و نیاز به opt-in پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Context Parameters: قابلیت‌های experimental ممکن است تغییر کنند و نیاز به @OptIn یا پرچم کامپایلر دارند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک type alias، تابع inline reified و DSL کوچک با builder بنویسید و خروجی آن را آزمایش کنید."],
        "class Logger {\n    fun info(message: String) = println(\"[INFO] $message\")\n}\n\n// Requires -Xcontext-parameters\ncontext(logger: Logger)\nfun report(total: Int) {\n    logger.info(\"total=$total\")\n}\n\nfun main() {\n    val logger = Logger()\n    with(logger) {\n        report(42)\n    }\n}\n// Kotlin lesson 669: Context Parameters",
        "[INFO] total=42\nنکته: مثال درس «Context Parameters» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "ویژگی‌های آزمایشی را در کد تولیدی فقط با بررسی نسخه و ثبت تصمیم به کار ببرید.",
        "kotlin");

    add(670,
        "Context Receivers Concepts",
        "این درس به موضوع «Context Receivers Concepts» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. type alias و جنریک و تابعی، inline و reified، contractها، APIهای آزمایشی، context parameterها و receiverهای مفهومی، builderهای ایمن نوع، SAM conversion، data object و مفاهیم تطبیق الگو را مرور می‌کنید.",
        ["Context Receivers Concepts: ویژگی موردنظر را با توجه به پایداری آن و نیاز به opt-in پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Context Receivers Concepts: قابلیت‌های experimental ممکن است تغییر کنند و نیاز به @OptIn یا پرچم کامپایلر دارند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک type alias، تابع inline reified و DSL کوچک با builder بنویسید و خروجی آن را آزمایش کنید."],
        "class Logger {\n    fun log(message: String) = println(\"LOG: $message\")\n}\n\ncontext(logger: Logger)\nfun greet(name: String) {\n    logger.log(\"سلام $name\")\n}\n\nfun main() {\n    with(Logger()) {\n        greet(\"سارا\")\n    }\n}\n// Kotlin lesson 670: Context Receivers Concepts",
        "خروجی نمونه:\nLOG: سلام سارا\nنکته: context receiverها با context parameterها جایگزین شده‌اند.",
        "ویژگی‌های آزمایشی را در کد تولیدی فقط با بررسی نسخه و ثبت تصمیم به کار ببرید.",
        "kotlin");

    add(671,
        "Contextual Resolution",
        "این درس به موضوع «Contextual Resolution» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. type alias و جنریک و تابعی، inline و reified، contractها، APIهای آزمایشی، context parameterها و receiverهای مفهومی، builderهای ایمن نوع، SAM conversion، data object و مفاهیم تطبیق الگو را مرور می‌کنید.",
        ["Contextual Resolution: ویژگی موردنظر را با توجه به پایداری آن و نیاز به opt-in پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Contextual Resolution: قابلیت‌های experimental ممکن است تغییر کنند و نیاز به @OptIn یا پرچم کامپایلر دارند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک type alias، تابع inline reified و DSL کوچک با builder بنویسید و خروجی آن را آزمایش کنید."],
        "interface TimeSource {\n    fun now(): Long\n}\n\ncontext(clock: TimeSource)\nfun timestamp(): String = \"زمان: ${clock.now()}\"\n\nfun main() {\n    val fixed = object : TimeSource {\n        override fun now() = 1000L\n    }\n    with(fixed) {\n        println(timestamp())\n    }\n}\n// Kotlin lesson 671: Contextual Resolution",
        "خروجی نمونه:\nزمان: 1000\nنکته: خروجی نمونهٔ درس «Contextual Resolution» را با کد مقایسه کنید.",
        "ویژگی‌های آزمایشی را در کد تولیدی فقط با بررسی نسخه و ثبت تصمیم به کار ببرید.",
        "kotlin");

    add(672,
        "DSL Design",
        "این درس به موضوع «DSL Design» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. type alias و جنریک و تابعی، inline و reified، contractها، APIهای آزمایشی، context parameterها و receiverهای مفهومی، builderهای ایمن نوع، SAM conversion، data object و مفاهیم تطبیق الگو را مرور می‌کنید.",
        ["DSL Design: ویژگی موردنظر را با توجه به پایداری آن و نیاز به opt-in پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "DSL Design: قابلیت‌های experimental ممکن است تغییر کنند و نیاز به @OptIn یا پرچم کامپایلر دارند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک type alias، تابع inline reified و DSL کوچک با builder بنویسید و خروجی آن را آزمایش کنید."],
        "class RouteBuilder {\n    val paths = mutableListOf<String>()\n    fun route(path: String) { paths.add(path) }\n}\n\nfun routes(block: RouteBuilder.() -> Unit): List<String> =\n    RouteBuilder().apply(block).paths\n\nfun main() {\n    val result = routes {\n        route(\"/users\")\n        route(\"/orders\")\n    }\n    println(result)\n}\n// Kotlin lesson 672: DSL Design",
        "خروجی نمونه:\n[/users, /orders]\nنکته: خروجی نمونهٔ درس «DSL Design» را با کد مقایسه کنید.",
        "ویژگی‌های آزمایشی را در کد تولیدی فقط با بررسی نسخه و ثبت تصمیم به کار ببرید.",
        "kotlin");

    add(673,
        "Type-Safe Builders",
        "این درس به موضوع «Type-Safe Builders» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. type alias و جنریک و تابعی، inline و reified، contractها، APIهای آزمایشی، context parameterها و receiverهای مفهومی، builderهای ایمن نوع، SAM conversion، data object و مفاهیم تطبیق الگو را مرور می‌کنید.",
        ["Type-Safe Builders: ویژگی موردنظر را با توجه به پایداری آن و نیاز به opt-in پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Type-Safe Builders: قابلیت‌های experimental ممکن است تغییر کنند و نیاز به @OptIn یا پرچم کامپایلر دارند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک type alias، تابع inline reified و DSL کوچک با builder بنویسید و خروجی آن را آزمایش کنید."],
        "@DslMarker\nannotation class HtmlDsl\n\n@HtmlDsl\nclass Div {\n    val children = mutableListOf<String>()\n    fun p(text: String) { children.add(\"<p>$text</p>\") }\n}\n\nfun div(block: Div.() -> Unit): String {\n    val d = Div()\n    d.block()\n    return \"<div>\" + d.children.joinToString(\"\") + \"</div>\"\n}\n\nfun main() {\n    val html = div {\n        p(\"Hello\")\n        p(\"Kotlin\")\n    }\n    println(html)\n}\n// Kotlin lesson 673: Type-Safe Builders",
        "<div><p>Hello</p><p>Kotlin</p></div>\nنکته: مثال درس «Type-Safe Builders» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "ویژگی‌های آزمایشی را در کد تولیدی فقط با بررسی نسخه و ثبت تصمیم به کار ببرید.",
        "kotlin");

    add(674,
        "Builder Inference",
        "این درس به موضوع «Builder Inference» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. type alias و جنریک و تابعی، inline و reified، contractها، APIهای آزمایشی، context parameterها و receiverهای مفهومی، builderهای ایمن نوع، SAM conversion، data object و مفاهیم تطبیق الگو را مرور می‌کنید.",
        ["Builder Inference: ویژگی موردنظر را با توجه به پایداری آن و نیاز به opt-in پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Builder Inference: قابلیت‌های experimental ممکن است تغییر کنند و نیاز به @OptIn یا پرچم کامپایلر دارند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک type alias، تابع inline reified و DSL کوچک با builder بنویسید و خروجی آن را آزمایش کنید."],
        "class PersonBuilder {\n    var name: String = \"\"\n    var age: Int = 0\n}\n\nfun buildPerson(block: PersonBuilder.() -> Unit): String {\n    val builder = PersonBuilder().apply(block)\n    return \"${builder.name}:${builder.age}\"\n}\n\nfun main() {\n    val result = buildPerson {\n        name = \"علی\"\n        age = 30\n    }\n    println(result)\n}\n// Kotlin lesson 674: Builder Inference",
        "خروجی نمونه:\nعلی:30\nنکته: خروجی نمونهٔ درس «Builder Inference» را با کد مقایسه کنید.",
        "ویژگی‌های آزمایشی را در کد تولیدی فقط با بررسی نسخه و ثبت تصمیم به کار ببرید.",
        "kotlin");

    add(675,
        "Builder Patterns",
        "این درس به موضوع «Builder Patterns» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. type alias و جنریک و تابعی، inline و reified، contractها، APIهای آزمایشی، context parameterها و receiverهای مفهومی، builderهای ایمن نوع، SAM conversion، data object و مفاهیم تطبیق الگو را مرور می‌کنید.",
        ["Builder Patterns: ویژگی موردنظر را با توجه به پایداری آن و نیاز به opt-in پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Builder Patterns: قابلیت‌های experimental ممکن است تغییر کنند و نیاز به @OptIn یا پرچم کامپایلر دارند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک type alias، تابع inline reified و DSL کوچک با builder بنویسید و خروجی آن را آزمایش کنید."],
        "data class Request(val url: String, val method: String, val timeout: Int)\n\nclass RequestBuilder {\n    var url: String = \"\"\n    var method: String = \"GET\"\n    var timeout: Int = 30\n    fun build() = Request(url, method, timeout)\n}\n\nfun request(block: RequestBuilder.() -> Unit): Request =\n    RequestBuilder().apply(block).build()\n\nfun main() {\n    println(request { url = \"/api/users\"; method = \"POST\" })\n}\n// Kotlin lesson 675: Builder Patterns",
        "خروجی نمونه:\nRequest(url=/api/users, method=POST, timeout=30)\nنکته: خروجی نمونهٔ درس «Builder Patterns» را با کد مقایسه کنید.",
        "ویژگی‌های آزمایشی را در کد تولیدی فقط با بررسی نسخه و ثبت تصمیم به کار ببرید.",
        "kotlin");

    add(676,
        "SAM Conversions",
        "این درس به موضوع «SAM Conversions» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. type alias و جنریک و تابعی، inline و reified، contractها، APIهای آزمایشی، context parameterها و receiverهای مفهومی، builderهای ایمن نوع، SAM conversion، data object و مفاهیم تطبیق الگو را مرور می‌کنید.",
        ["SAM Conversions: ویژگی موردنظر را با توجه به پایداری آن و نیاز به opt-in پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "SAM Conversions: قابلیت‌های experimental ممکن است تغییر کنند و نیاز به @OptIn یا پرچم کامپایلر دارند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک type alias، تابع inline reified و DSL کوچک با builder بنویسید و خروجی آن را آزمایش کنید."],
        "fun interface Validator {\n    fun validate(input: String): Boolean\n}\n\nfun runValidation(input: String, validator: Validator): Boolean = validator.validate(input)\n\nfun main() {\n    val notEmpty = Validator { it.isNotBlank() }\n    println(runValidation(\"Kotlin\", notEmpty))\n    println(runValidation(\"   \", notEmpty))\n\n    val thread = Thread { println(\"running in thread\") }\n    thread.start()\n    thread.join()\n}\n// Kotlin lesson 676: SAM Conversions",
        "true\nfalse\nrunning in thread\nنکته: مثال درس «SAM Conversions» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "ویژگی‌های آزمایشی را در کد تولیدی فقط با بررسی نسخه و ثبت تصمیم به کار ببرید.",
        "kotlin");

    add(677,
        "Functional Interfaces",
        "این درس به موضوع «Functional Interfaces» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. type alias و جنریک و تابعی، inline و reified، contractها، APIهای آزمایشی، context parameterها و receiverهای مفهومی، builderهای ایمن نوع، SAM conversion، data object و مفاهیم تطبیق الگو را مرور می‌کنید.",
        ["Functional Interfaces: ویژگی موردنظر را با توجه به پایداری آن و نیاز به opt-in پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Functional Interfaces: قابلیت‌های experimental ممکن است تغییر کنند و نیاز به @OptIn یا پرچم کامپایلر دارند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک type alias، تابع inline reified و DSL کوچک با builder بنویسید و خروجی آن را آزمایش کنید."],
        "fun interface Predicate<T> {\n    fun test(value: T): Boolean\n}\n\nfun main() {\n    val isEven = Predicate<Int> { it % 2 == 0 }\n    println(isEven.test(4))\n}\n// Kotlin lesson 677: Functional Interfaces",
        "خروجی نمونه:\ntrue\nنکته: خروجی نمونهٔ درس «Functional Interfaces» را با کد مقایسه کنید.",
        "ویژگی‌های آزمایشی را در کد تولیدی فقط با بررسی نسخه و ثبت تصمیم به کار ببرید.",
        "kotlin");

    add(678,
        "Data Objects",
        "این درس به موضوع «Data Objects» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. type alias و جنریک و تابعی، inline و reified، contractها، APIهای آزمایشی، context parameterها و receiverهای مفهومی، builderهای ایمن نوع، SAM conversion، data object و مفاهیم تطبیق الگو را مرور می‌کنید.",
        ["Data Objects: ویژگی موردنظر را با توجه به پایداری آن و نیاز به opt-in پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Data Objects: قابلیت‌های experimental ممکن است تغییر کنند و نیاز به @OptIn یا پرچم کامپایلر دارند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک type alias، تابع inline reified و DSL کوچک با builder بنویسید و خروجی آن را آزمایش کنید."],
        "data object Loading\nobject Empty\n\nfun main() {\n    println(Loading)\n    println(Loading == Loading)\n}\n// Kotlin lesson 678: Data Objects",
        "خروجی نمونه:\nLoading\ntrue\nنکته: خروجی نمونهٔ درس «Data Objects» را با کد مقایسه کنید.",
        "ویژگی‌های آزمایشی را در کد تولیدی فقط با بررسی نسخه و ثبت تصمیم به کار ببرید.",
        "kotlin");

    add(679,
        "Pattern Matching Concepts",
        "این درس به موضوع «Pattern Matching Concepts» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. type alias و جنریک و تابعی، inline و reified، contractها، APIهای آزمایشی، context parameterها و receiverهای مفهومی، builderهای ایمن نوع، SAM conversion، data object و مفاهیم تطبیق الگو را مرور می‌کنید.",
        ["Pattern Matching Concepts: ویژگی موردنظر را با توجه به پایداری آن و نیاز به opt-in پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Pattern Matching Concepts: قابلیت‌های experimental ممکن است تغییر کنند و نیاز به @OptIn یا پرچم کامپایلر دارند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک type alias، تابع inline reified و DSL کوچک با builder بنویسید و خروجی آن را آزمایش کنید."],
        "sealed interface Result\ndata class Success(val value: Int) : Result\ndata class Failure(val message: String) : Result\n\nfun describe(result: Result): String = when (result) {\n    is Success -> \"موفق: ${result.value}\"\n    is Failure -> \"خطا: ${result.message}\"\n}\n\nfun main() {\n    println(describe(Success(5)))\n    println(describe(Failure(\"نامعتبر\")))\n}\n// Kotlin lesson 679: Pattern Matching Concepts",
        "خروجی نمونه:\nموفق: 5\nخطا: نامعتبر\nنکته: خروجی نمونهٔ درس «Pattern Matching Concepts» را با کد مقایسه کنید.",
        "ویژگی‌های آزمایشی را در کد تولیدی فقط با بررسی نسخه و ثبت تصمیم به کار ببرید.",
        "kotlin");

    add(680,
        "Advanced Language Design",
        "این درس به موضوع «Advanced Language Design» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. type alias و جنریک و تابعی، inline و reified، contractها، APIهای آزمایشی، context parameterها و receiverهای مفهومی، builderهای ایمن نوع، SAM conversion، data object و مفاهیم تطبیق الگو را مرور می‌کنید.",
        ["Advanced Language Design: ویژگی موردنظر را با توجه به پایداری آن و نیاز به opt-in پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Advanced Language Design: قابلیت‌های experimental ممکن است تغییر کنند و نیاز به @OptIn یا پرچم کامپایلر دارند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک type alias، تابع inline reified و DSL کوچک با builder بنویسید و خروجی آن را آزمایش کنید."],
        "sealed interface Expr\ndata class Num(val value: Int) : Expr\ndata class Add(val left: Expr, val right: Expr) : Expr\n\nfun eval(expr: Expr): Int = when (expr) {\n    is Num -> expr.value\n    is Add -> eval(expr.left) + eval(expr.right)\n}\n\nfun main() {\n    println(eval(Add(Num(2), Num(3))))\n}\n// Kotlin lesson 680: Advanced Language Design",
        "خروجی نمونه:\n5\nنکته: خروجی نمونهٔ درس «Advanced Language Design» را با کد مقایسه کنید.",
        "ویژگی‌های آزمایشی را در کد تولیدی فقط با بررسی نسخه و ثبت تصمیم به کار ببرید.",
        "kotlin");

})();
