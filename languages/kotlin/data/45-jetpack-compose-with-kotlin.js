(function () {
    const add = kotlinGroup("45. Jetpack Compose with Kotlin");

    add(931,
        "Introduction to Jetpack Compose",
        "این درس به موضوع «Introduction to Jetpack Compose» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["Introduction to Jetpack Compose: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Introduction to Jetpack Compose: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "import androidx.compose.material3.Text\nimport androidx.compose.ui.window.application\n\nfun main() = application {\n    println(\"Jetpack Compose رابط را با توابع Kotlin توصیف می‌کند\")\n}\n// Kotlin lesson 931: Introduction to Jetpack Compose",
        "خروجی نمونه:\nJetpack Compose رابط را با توابع Kotlin توصیف می‌کند\nنکته: خروجی نمونهٔ درس «Introduction to Jetpack Compose» را با کد مقایسه کنید.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(932,
        "Declarative UI",
        "این درس به موضوع «Declarative UI» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["Declarative UI: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Declarative UI: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "data class UiState(val count: Int)\n\nfun render(state: UiState): String = \"شمارش: ${state.count}\"\n\nfun main() {\n    println(render(UiState(3)))\n}\n// Kotlin lesson 932: Declarative UI",
        "خروجی نمونه:\nشمارش: 3\nنکته: خروجی نمونهٔ درس «Declarative UI» را با کد مقایسه کنید.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(933,
        "Composable Functions",
        "این درس به موضوع «Composable Functions» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["Composable Functions: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Composable Functions: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "import androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\n\n@Composable\nfun Greeting(name: String) {\n    Text(text = \"سلام $name\")\n}\n\nfun main() {\n    println(\"تابع Composable با پارامتر نام تعریف شد\")\n}\n// Kotlin lesson 933: Composable Functions",
        "خروجی نمونه:\nتابع Composable با پارامتر نام تعریف شد\nنکته: برای پیش‌نمایش از @Preview و برای اجرا ابزار Compose لازم است.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(934,
        "@Composable Annotation",
        "این درس به موضوع «@Composable Annotation» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["@Composable Annotation: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "@Composable Annotation: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "import androidx.compose.runtime.Composable\n\n@Composable\nfun Divider() {\n    println(\"خط جداکننده\")\n}\n\nfun main() {\n    println(\"annotation @Composable تابع را وارد سیستم چیدمان می‌کند\")\n}\n// Kotlin lesson 934: @Composable Annotation",
        "خروجی نمونه:\nannotation @Composable تابع را وارد سیستم چیدمان می‌کند\nنکته: خروجی نمونهٔ درس «@Composable Annotation» را با کد مقایسه کنید.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(935,
        "Compose UI Tree",
        "این درس به موضوع «Compose UI Tree» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["Compose UI Tree: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Compose UI Tree: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "data class Node(val name: String, val children: List<Node> = emptyList())\n\nfun main() {\n    val tree = Node(\"Column\", listOf(Node(\"Text\"), Node(\"Button\")))\n    println(tree.name)\n    println(tree.children.map { it.name })\n}\n// Kotlin lesson 935: Compose UI Tree",
        "خروجی نمونه:\nColumn\n[Text, Button]\nنکته: خروجی نمونهٔ درس «Compose UI Tree» را با کد مقایسه کنید.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(936,
        "Composition",
        "این درس به موضوع «Composition» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["Composition: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Composition: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "fun main() {\n    var count = 0\n    val composition = buildString { append(\"اولیه: $count\") }\n    count++\n    println(composition)\n    println(\"شمارش فعلی: $count\")\n}\n// Kotlin lesson 936: Composition",
        "خروجی نمونه:\nاولیه: 0\nشمارش فعلی: 1\nنکته: خروجی نمونهٔ درس «Composition» را با کد مقایسه کنید.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(937,
        "Recomposition",
        "این درس به موضوع «Recomposition» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["Recomposition: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Recomposition: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "fun main() {\n    var state = 1\n    repeat(3) {\n        println(\"ترکیب مجدد برای مقدار $state\")\n        state++\n    }\n}\n// Kotlin lesson 937: Recomposition",
        "خروجی نمونه:\nترکیب مجدد برای مقدار 1\nترکیب مجدد برای مقدار 2\nترکیب مجدد برای مقدار 3\nنکته: خروجی نمونهٔ درس «Recomposition» را با کد مقایسه کنید.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(938,
        "Compose State",
        "این درس به موضوع «Compose State» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["Compose State: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Compose State: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "import androidx.compose.runtime.getValue\nimport androidx.compose.runtime.mutableStateOf\nimport androidx.compose.runtime.setValue\n\nfun main() {\n    var count by mutableStateOf(0)\n    count++\n    println(count)\n}\n// Kotlin lesson 938: Compose State",
        "خروجی نمونه:\n1\nنکته: خروجی نمونهٔ درس «Compose State» را با کد مقایسه کنید.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(939,
        "remember",
        "این درس به موضوع «remember» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["remember: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "remember: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "fun main() {\n    val cached = listOf(1, 2, 3).map { it * 2 }\n    println(cached)\n    println(\"remember مقدار را بین ترکیب‌ها نگه می‌دارد\")\n}\n// Kotlin lesson 939: remember",
        "خروجی نمونه:\n[2, 4, 6]\nremember مقدار را بین ترکیب‌ها نگه می‌دارد\nنکته: خروجی نمونهٔ درس «remember» را با کد مقایسه کنید.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(940,
        "mutableStateOf",
        "این درس به موضوع «mutableStateOf» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["mutableStateOf: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "mutableStateOf: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "import androidx.compose.runtime.mutableStateOf\n\nfun main() {\n    val count = mutableStateOf(0)\n    count.value = 5\n    println(\"مقدار وضعیت: ${count.value}\")\n}\n// Kotlin lesson 940: mutableStateOf",
        "خروجی نمونه:\nمقدار وضعیت: 5\nنکته: خروجی نمونهٔ درس «mutableStateOf» را با کد مقایسه کنید.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(941,
        "rememberSaveable",
        "این درس به موضوع «rememberSaveable» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["rememberSaveable: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "rememberSaveable: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "fun main() {\n    val saved = mapOf(\"count\" to 7)\n    println(\"مقدار بازیابی‌شده: ${saved[\"count\"]}\")\n}\n// Kotlin lesson 941: rememberSaveable",
        "خروجی نمونه:\nمقدار بازیابی‌شده: 7\nنکته: rememberSaveable مقدار را در بازیابی وضعیت Activity حفظ می‌کند.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(942,
        "State Hoisting",
        "این درس به موضوع «State Hoisting» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["State Hoisting: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "State Hoisting: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "fun display(count: Int): String = \"شمارش: $count\"\nfun increment(count: Int): Int = count + 1\n\nfun main() {\n    var count = 0\n    count = increment(count)\n    println(display(count))\n}\n// Kotlin lesson 942: State Hoisting",
        "خروجی نمونه:\nشمارش: 1\nنکته: وضعیت به والد منتقل می‌شود تا کامپوننت فرزند بی‌وضعیت و قابل تست بماند.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(943,
        "Stateless and Stateful Components",
        "این درس به موضوع «Stateless and Stateful Components» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["Stateless and Stateful Components: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Stateless and Stateful Components: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "fun statelessLabel(count: Int): String = \"تعداد: $count\"\n\nfun main() {\n    var count = 0\n    count++\n    println(statelessLabel(count))\n}\n// Kotlin lesson 943: Stateless and Stateful Components",
        "خروجی نمونه:\nتعداد: 1\nنکته: خروجی نمونهٔ درس «Stateless and Stateful Components» را با کد مقایسه کنید.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(944,
        "Side Effects",
        "این درس به موضوع «Side Effects» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["Side Effects: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Side Effects: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "fun main() {\n    var renderCount = 0\n    renderCount++\n    println(\"اثر جانبی ثبت شد: $renderCount\")\n}\n// Kotlin lesson 944: Side Effects",
        "خروجی نمونه:\nاثر جانبی ثبت شد: 1\nنکته: در Compose اثرهای جانبی باید در APIهای effect مدیریت شوند.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(945,
        "LaunchedEffect",
        "این درس به موضوع «LaunchedEffect» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["LaunchedEffect: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "LaunchedEffect: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "import kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    println(\"LaunchedEffect با تغییر کلید دوباره اجرا می‌شود\")\n}\n// Kotlin lesson 945: LaunchedEffect",
        "خروجی نمونه:\nLaunchedEffect با تغییر کلید دوباره اجرا می‌شود\nنکته: خروجی نمونهٔ درس «LaunchedEffect» را با کد مقایسه کنید.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(946,
        "DisposableEffect",
        "این درس به موضوع «DisposableEffect» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["DisposableEffect: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "DisposableEffect: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "fun main() {\n    val listener = \"شنونده\"\n    println(\"ثبت $listener\")\n    println(\"آزادسازی $listener در onDispose\")\n}\n// Kotlin lesson 946: DisposableEffect",
        "خروجی نمونه:\nثبت شنونده\nآزادسازی شنونده در onDispose\nنکته: خروجی نمونهٔ درس «DisposableEffect» را با کد مقایسه کنید.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(947,
        "SideEffect",
        "این درس به موضوع «SideEffect» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["SideEffect: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "SideEffect: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "fun main() {\n    val state = \"آماده\"\n    println(\"همگام‌سازی بعد از هر ترکیب موفق: $state\")\n}\n// Kotlin lesson 947: SideEffect",
        "خروجی نمونه:\nهمگام‌سازی بعد از هر ترکیب موفق: آماده\nنکته: خروجی نمونهٔ درس «SideEffect» را با کد مقایسه کنید.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(948,
        "produceState",
        "این درس به موضوع «produceState» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["produceState: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "produceState: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "fun main() {\n    var value: String? = null\n    value = \"بارگذاری شد\"\n    println(value)\n}\n// Kotlin lesson 948: produceState",
        "خروجی نمونه:\nبارگذاری شد\nنکته: produceState یک State را از یک عملیات ناهمگام می‌سازد.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(949,
        "derivedStateOf",
        "این درس به موضوع «derivedStateOf» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["derivedStateOf: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "derivedStateOf: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "fun main() {\n    val items = listOf(1, 2, 3, 4)\n    val evenCount = items.count { it % 2 == 0 }\n    println(\"تعداد زوج‌ها: $evenCount\")\n}\n// Kotlin lesson 949: derivedStateOf",
        "خروجی نمونه:\nتعداد زوج‌ها: 2\nنکته: derivedStateOf مقدار مشتق‌شده را فقط هنگام تغییر ورودی‌ها بازمحاسبه می‌کند.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(950,
        "CompositionLocal",
        "این درس به موضوع «CompositionLocal» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["CompositionLocal: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "CompositionLocal: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "fun main() {\n    val localTheme = \"روشن\"\n    println(\"مقدار محلی: $localTheme\")\n}\n// Kotlin lesson 950: CompositionLocal",
        "خروجی نمونه:\nمقدار محلی: روشن\nنکته: CompositionLocal داده را بدون پاس‌دادن صریح در درخت توزیع می‌کند.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(951,
        "Compose Layouts",
        "این درس به موضوع «Compose Layouts» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["Compose Layouts: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Compose Layouts: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "data class Box(val width: Int, val height: Int)\n\nfun main() {\n    val row = listOf(Box(40, 20), Box(60, 20))\n    println(\"عرض کل ردیف: ${row.sumOf { it.width }}\")\n}\n// Kotlin lesson 951: Compose Layouts",
        "خروجی نمونه:\nعرض کل ردیف: 100\nنکته: خروجی نمونهٔ درس «Compose Layouts» را با کد مقایسه کنید.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(952,
        "Row",
        "این درس به موضوع «Row» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["Row: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Row: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "fun main() {\n    val children = listOf(\"متن\", \"دکمه\")\n    println(children.joinToString(\" | \"))\n}\n// Kotlin lesson 952: Row",
        "خروجی نمونه:\nمتن | دکمه\nنکته: خروجی نمونهٔ درس «Row» را با کد مقایسه کنید.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(953,
        "Column",
        "این درس به موضوع «Column» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["Column: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Column: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "fun main() {\n    val children = listOf(\"عنوان\", \"توضیح\")\n    children.forEach { println(it) }\n}\n// Kotlin lesson 953: Column",
        "خروجی نمونه:\nعنوان\nتوضیح\nنکته: خروجی نمونهٔ درس «Column» را با کد مقایسه کنید.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(954,
        "Box",
        "این درس به موضوع «Box» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["Box: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Box: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "fun main() {\n    val layers = listOf(\"پس‌زمینه\", \"متن\")\n    layers.forEachIndexed { index, layer -> println(\"لایه $index: $layer\") }\n}\n// Kotlin lesson 954: Box",
        "خروجی نمونه:\nلایه 0: پس‌زمینه\nلایه 1: متن\nنکته: خروجی نمونهٔ درس «Box» را با کد مقایسه کنید.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(955,
        "LazyColumn",
        "این درس به موضوع «LazyColumn» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["LazyColumn: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "LazyColumn: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "fun main() {\n    val items = listOf(\"الف\", \"ب\", \"ج\")\n    items.forEach { println(\"آیتم: $it\") }\n}\n// Kotlin lesson 955: LazyColumn",
        "خروجی نمونه:\nآیتم: الف\nآیتم: ب\nآیتم: ج\nنکته: LazyColumn فقط آیتم‌های قابل مشاهده را می‌سازد.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(956,
        "LazyRow",
        "این درس به موضوع «LazyRow» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["LazyRow: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "LazyRow: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "fun main() {\n    val chips = listOf(\"همه\", \"کتاب\", \"صوتی\")\n    println(chips.joinToString(\" \"))\n}\n// Kotlin lesson 956: LazyRow",
        "خروجی نمونه:\nهمه کتاب صوتی\nنکته: خروجی نمونهٔ درس «LazyRow» را با کد مقایسه کنید.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(957,
        "Modifier",
        "این درس به موضوع «Modifier» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["Modifier: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Modifier: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "fun main() {\n    val chain = listOf(\"padding\", \"fillMaxWidth\", \"clickable\")\n    println(chain.joinToString(\" -> \"))\n}\n// Kotlin lesson 957: Modifier",
        "خروجی نمونه:\npadding -> fillMaxWidth -> clickable\nنکته: خروجی نمونهٔ درس «Modifier» را با کد مقایسه کنید.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(958,
        "Material Design",
        "این درس به موضوع «Material Design» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["Material Design: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Material Design: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "fun main() {\n    val components = listOf(\"TopAppBar\", \"Button\", \"Card\")\n    println(\"اجزای Material: ${components.joinToString(\", \")}\")\n}\n// Kotlin lesson 958: Material Design",
        "خروجی نمونه:\nاجزای Material: TopAppBar, Button, Card\nنکته: خروجی نمونهٔ درس «Material Design» را با کد مقایسه کنید.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(959,
        "Material 3",
        "این درس به موضوع «Material 3» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["Material 3: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Material 3: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "fun main() {\n    val tokens = mapOf(\"primary\" to \"رنگ اصلی\", \"surface\" to \"رنگ سطح\")\n    tokens.forEach { (name, value) -> println(\"$name: $value\") }\n}\n// Kotlin lesson 959: Material 3",
        "خروجی نمونه:\nprimary: رنگ اصلی\nsurface: رنگ سطح\nنکته: خروجی نمونهٔ درس «Material 3» را با کد مقایسه کنید.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

    add(960,
        "Compose Navigation",
        "این درس به موضوع «Compose Navigation» در بخش Jetpack Compose می‌پردازد. مدل اعلامی UI، تابع Composable، چرخه composition و recomposition، state و remember و mutableStateOf و rememberSaveable، hoisting، side effectها، LaunchedEffect و DisposableEffect و produceState و derivedStateOf و CompositionLocal، layoutها، LazyList، Modifier، Material 3 و Navigation را یاد می‌گیرید.",
        ["Compose Navigation: وضعیت Composable و جریان recomposition آن را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Compose Navigation: Composable باید بدون عوارض جانبی مستقیم باشد و state را با remember و hoisting مدیریت کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه Compose بسازید که فهرست LazyColumn را نمایش دهد و با دکمه وضعیت را تغییر دهد."],
        "fun routeFor(screen: String): String = when (screen) {\n    \"home\" -> \"/home\"\n    \"settings\" -> \"/settings\"\n    else -> \"/not-found\"\n}\n\nfun main() {\n    println(routeFor(\"home\"))\n}\n// Kotlin lesson 960: Compose Navigation",
        "خروجی نمونه:\n/home\nنکته: خروجی نمونهٔ درس «Compose Navigation» را با کد مقایسه کنید.",
        "state را تا سطح لازم hoist کنید و برای side effectها از APIهای effect استفاده کنید نه از بدنه Composable.",
        "kotlin");

})();
