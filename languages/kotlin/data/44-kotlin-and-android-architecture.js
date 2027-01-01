(function () {
    const add = kotlinGroup("44. Kotlin and Android Architecture");

    add(911,
        "Android Architecture Fundamentals",
        "این درس به موضوع «Android Architecture Fundamentals» در بخش معماری اندروید می‌پردازد. تفکیک نگرانی‌ها، MVVM و MVP و MVI، Clean Architecture، الگوی Repository و UseCase، تزریق وابستگی با Hilt و Koin، مدیریت وضعیت، StateFlow و SharedFlow، جمع‌آوری امن Flow در چرخه عمر، repeatOnLifecycle، Navigation، ماژول‌بندی، offline-first و تست اندروید را یاد می‌گیرید.",
        ["Android Architecture Fundamentals: مرز لایه‌ها و جریان داده از UI تا منبع داده را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Android Architecture Fundamentals: UI نباید به جزئیات منبع داده وابسته باشد و وضعیت باید یک منبع حقیقت واحد داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه ساده را با ViewModel، StateFlow و Repository طراحی کنید و تغییر وضعیت را تست نمایید."],
        "fun main() {\n    val layers = listOf(\"UI\", \"Domain\", \"Data\")\n    layers.forEach { println(\"لایه: $it\") }\n}\n// Kotlin lesson 911: Android Architecture Fundamentals",
        "خروجی نمونه:\nلایه: UI\nلایه: Domain\nلایه: Data\nنکته: خروجی نمونهٔ درس «Android Architecture Fundamentals» را با کد مقایسه کنید.",
        "از معماری بیش‌ازحد برای پروژه کوچک پرهیز کنید اما جریان داده و مالکیت وضعیت را از ابتدا روشن نگه دارید.",
        "kotlin");

    add(912,
        "Separation of Concerns",
        "این درس به موضوع «Separation of Concerns» در بخش معماری اندروید می‌پردازد. تفکیک نگرانی‌ها، MVVM و MVP و MVI، Clean Architecture، الگوی Repository و UseCase، تزریق وابستگی با Hilt و Koin، مدیریت وضعیت، StateFlow و SharedFlow، جمع‌آوری امن Flow در چرخه عمر، repeatOnLifecycle، Navigation، ماژول‌بندی، offline-first و تست اندروید را یاد می‌گیرید.",
        ["Separation of Concerns: مرز لایه‌ها و جریان داده از UI تا منبع داده را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Separation of Concerns: UI نباید به جزئیات منبع داده وابسته باشد و وضعیت باید یک منبع حقیقت واحد داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه ساده را با ViewModel، StateFlow و Repository طراحی کنید و تغییر وضعیت را تست نمایید."],
        "class UserRepository {\n    fun loadName(): String = \"سارا\"\n}\n\nclass ProfileViewModel(private val repo: UserRepository) {\n    fun title(): String = \"پروفایل ${repo.loadName()}\"\n}\n\nfun main() {\n    println(ProfileViewModel(UserRepository()).title())\n}\n// Kotlin lesson 912: Separation of Concerns",
        "خروجی نمونه:\nپروفایل سارا\nنکته: خروجی نمونهٔ درس «Separation of Concerns» را با کد مقایسه کنید.",
        "از معماری بیش‌ازحد برای پروژه کوچک پرهیز کنید اما جریان داده و مالکیت وضعیت را از ابتدا روشن نگه دارید.",
        "kotlin");

    add(913,
        "MVVM Architecture",
        "این درس به موضوع «MVVM Architecture» در بخش معماری اندروید می‌پردازد. تفکیک نگرانی‌ها، MVVM و MVP و MVI، Clean Architecture، الگوی Repository و UseCase، تزریق وابستگی با Hilt و Koin، مدیریت وضعیت، StateFlow و SharedFlow، جمع‌آوری امن Flow در چرخه عمر، repeatOnLifecycle، Navigation، ماژول‌بندی، offline-first و تست اندروید را یاد می‌گیرید.",
        ["MVVM Architecture: مرز لایه‌ها و جریان داده از UI تا منبع داده را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "MVVM Architecture: UI نباید به جزئیات منبع داده وابسته باشد و وضعیت باید یک منبع حقیقت واحد داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه ساده را با ViewModel، StateFlow و Repository طراحی کنید و تغییر وضعیت را تست نمایید."],
        "class CounterViewModel {\n    var count = 0\n        private set\n    fun increment() { count++ }\n}\n\nfun main() {\n    val vm = CounterViewModel()\n    vm.increment()\n    println(\"وضعیت نمایش: ${vm.count}\")\n}\n// Kotlin lesson 913: MVVM Architecture",
        "خروجی نمونه:\nوضعیت نمایش: 1\nنکته: خروجی نمونهٔ درس «MVVM Architecture» را با کد مقایسه کنید.",
        "از معماری بیش‌ازحد برای پروژه کوچک پرهیز کنید اما جریان داده و مالکیت وضعیت را از ابتدا روشن نگه دارید.",
        "kotlin");

    add(914,
        "MVP Architecture",
        "این درس به موضوع «MVP Architecture» در بخش معماری اندروید می‌پردازد. تفکیک نگرانی‌ها، MVVM و MVP و MVI، Clean Architecture، الگوی Repository و UseCase، تزریق وابستگی با Hilt و Koin، مدیریت وضعیت، StateFlow و SharedFlow، جمع‌آوری امن Flow در چرخه عمر، repeatOnLifecycle، Navigation، ماژول‌بندی، offline-first و تست اندروید را یاد می‌گیرید.",
        ["MVP Architecture: مرز لایه‌ها و جریان داده از UI تا منبع داده را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "MVP Architecture: UI نباید به جزئیات منبع داده وابسته باشد و وضعیت باید یک منبع حقیقت واحد داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه ساده را با ViewModel، StateFlow و Repository طراحی کنید و تغییر وضعیت را تست نمایید."],
        "interface LoginView {\n    fun showMessage(message: String)\n}\n\nclass LoginPresenter(private val view: LoginView) {\n    fun login(name: String) {\n        if (name.isNotBlank()) view.showMessage(\"خوش آمدید $name\")\n        else view.showMessage(\"نام خالی است\")\n    }\n}\n\nfun main() {\n    val view = object : LoginView {\n        override fun showMessage(message: String) = println(message)\n    }\n    LoginPresenter(view).login(\"علی\")\n}\n// Kotlin lesson 914: MVP Architecture",
        "خروجی نمونه:\nخوش آمدید علی\nنکته: خروجی نمونهٔ درس «MVP Architecture» را با کد مقایسه کنید.",
        "از معماری بیش‌ازحد برای پروژه کوچک پرهیز کنید اما جریان داده و مالکیت وضعیت را از ابتدا روشن نگه دارید.",
        "kotlin");

    add(915,
        "MVI Architecture",
        "این درس به موضوع «MVI Architecture» در بخش معماری اندروید می‌پردازد. تفکیک نگرانی‌ها، MVVM و MVP و MVI، Clean Architecture، الگوی Repository و UseCase، تزریق وابستگی با Hilt و Koin، مدیریت وضعیت، StateFlow و SharedFlow، جمع‌آوری امن Flow در چرخه عمر، repeatOnLifecycle، Navigation، ماژول‌بندی، offline-first و تست اندروید را یاد می‌گیرید.",
        ["MVI Architecture: مرز لایه‌ها و جریان داده از UI تا منبع داده را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "MVI Architecture: UI نباید به جزئیات منبع داده وابسته باشد و وضعیت باید یک منبع حقیقت واحد داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه ساده را با ViewModel، StateFlow و Repository طراحی کنید و تغییر وضعیت را تست نمایید."],
        "sealed interface Intent\ndata object Increment : Intent\n\ndata class State(val count: Int = 0)\n\nfun reduce(state: State, intent: Intent): State = when (intent) {\n    Increment -> state.copy(count = state.count + 1)\n}\n\nfun main() {\n    var state = State()\n    state = reduce(state, Increment)\n    println(state)\n}\n// Kotlin lesson 915: MVI Architecture",
        "خروجی نمونه:\nState(count=1)\nنکته: خروجی نمونهٔ درس «MVI Architecture» را با کد مقایسه کنید.",
        "از معماری بیش‌ازحد برای پروژه کوچک پرهیز کنید اما جریان داده و مالکیت وضعیت را از ابتدا روشن نگه دارید.",
        "kotlin");

    add(916,
        "Clean Architecture",
        "این درس به موضوع «Clean Architecture» در بخش معماری اندروید می‌پردازد. تفکیک نگرانی‌ها، MVVM و MVP و MVI، Clean Architecture، الگوی Repository و UseCase، تزریق وابستگی با Hilt و Koin، مدیریت وضعیت، StateFlow و SharedFlow، جمع‌آوری امن Flow در چرخه عمر، repeatOnLifecycle، Navigation، ماژول‌بندی، offline-first و تست اندروید را یاد می‌گیرید.",
        ["Clean Architecture: مرز لایه‌ها و جریان داده از UI تا منبع داده را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Clean Architecture: UI نباید به جزئیات منبع داده وابسته باشد و وضعیت باید یک منبع حقیقت واحد داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه ساده را با ViewModel، StateFlow و Repository طراحی کنید و تغییر وضعیت را تست نمایید."],
        "class LocalSource {\n    fun read(): String = \"دادهٔ محلی\"\n}\n\nclass Repository(private val source: LocalSource) {\n    fun items(): List<String> = listOf(source.read())\n}\n\nfun main() {\n    println(Repository(LocalSource()).items())\n}\n// Kotlin lesson 916: Clean Architecture",
        "خروجی نمونه:\n[دادهٔ محلی]\nنکته: خروجی نمونهٔ درس «Clean Architecture» را با کد مقایسه کنید.",
        "از معماری بیش‌ازحد برای پروژه کوچک پرهیز کنید اما جریان داده و مالکیت وضعیت را از ابتدا روشن نگه دارید.",
        "kotlin");

    add(917,
        "Repository Pattern",
        "این درس به موضوع «Repository Pattern» در بخش معماری اندروید می‌پردازد. تفکیک نگرانی‌ها، MVVM و MVP و MVI، Clean Architecture، الگوی Repository و UseCase، تزریق وابستگی با Hilt و Koin، مدیریت وضعیت، StateFlow و SharedFlow، جمع‌آوری امن Flow در چرخه عمر، repeatOnLifecycle، Navigation، ماژول‌بندی، offline-first و تست اندروید را یاد می‌گیرید.",
        ["Repository Pattern: مرز لایه‌ها و جریان داده از UI تا منبع داده را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Repository Pattern: UI نباید به جزئیات منبع داده وابسته باشد و وضعیت باید یک منبع حقیقت واحد داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه ساده را با ViewModel، StateFlow و Repository طراحی کنید و تغییر وضعیت را تست نمایید."],
        "interface UserRepository {\n    fun find(id: Int): String?\n}\n\nclass InMemoryUserRepository : UserRepository {\n    private val users = mapOf(1 to \"سارا\")\n    override fun find(id: Int): String? = users[id]\n}\n\nfun main() {\n    println(InMemoryUserRepository().find(1))\n}\n// Kotlin lesson 917: Repository Pattern",
        "خروجی نمونه:\nسارا\nنکته: خروجی نمونهٔ درس «Repository Pattern» را با کد مقایسه کنید.",
        "از معماری بیش‌ازحد برای پروژه کوچک پرهیز کنید اما جریان داده و مالکیت وضعیت را از ابتدا روشن نگه دارید.",
        "kotlin");

    add(918,
        "Use Case Pattern",
        "این درس به موضوع «Use Case Pattern» در بخش معماری اندروید می‌پردازد. تفکیک نگرانی‌ها، MVVM و MVP و MVI، Clean Architecture، الگوی Repository و UseCase، تزریق وابستگی با Hilt و Koin، مدیریت وضعیت، StateFlow و SharedFlow، جمع‌آوری امن Flow در چرخه عمر، repeatOnLifecycle، Navigation، ماژول‌بندی، offline-first و تست اندروید را یاد می‌گیرید.",
        ["Use Case Pattern: مرز لایه‌ها و جریان داده از UI تا منبع داده را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Use Case Pattern: UI نباید به جزئیات منبع داده وابسته باشد و وضعیت باید یک منبع حقیقت واحد داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه ساده را با ViewModel، StateFlow و Repository طراحی کنید و تغییر وضعیت را تست نمایید."],
        "class GetGreeting {\n    operator fun invoke(name: String): String = \"سلام $name\"\n}\n\nfun main() {\n    val useCase = GetGreeting()\n    println(useCase(\"مریم\"))\n}\n// Kotlin lesson 918: Use Case Pattern",
        "خروجی نمونه:\nسلام مریم\nنکته: خروجی نمونهٔ درس «Use Case Pattern» را با کد مقایسه کنید.",
        "از معماری بیش‌ازحد برای پروژه کوچک پرهیز کنید اما جریان داده و مالکیت وضعیت را از ابتدا روشن نگه دارید.",
        "kotlin");

    add(919,
        "Dependency Injection",
        "این درس به موضوع «Dependency Injection» در بخش معماری اندروید می‌پردازد. تفکیک نگرانی‌ها، MVVM و MVP و MVI، Clean Architecture، الگوی Repository و UseCase، تزریق وابستگی با Hilt و Koin، مدیریت وضعیت، StateFlow و SharedFlow، جمع‌آوری امن Flow در چرخه عمر، repeatOnLifecycle، Navigation، ماژول‌بندی، offline-first و تست اندروید را یاد می‌گیرید.",
        ["Dependency Injection: مرز لایه‌ها و جریان داده از UI تا منبع داده را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Dependency Injection: UI نباید به جزئیات منبع داده وابسته باشد و وضعیت باید یک منبع حقیقت واحد داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه ساده را با ViewModel، StateFlow و Repository طراحی کنید و تغییر وضعیت را تست نمایید."],
        "interface Clock { fun now(): Long }\nclass FixedClock : Clock { override fun now() = 1000L }\n\nclass Service(private val clock: Clock) {\n    fun timestamp() = clock.now()\n}\n\nfun main() {\n    println(Service(FixedClock()).timestamp())\n}\n// Kotlin lesson 919: Dependency Injection",
        "خروجی نمونه:\n1000\nنکته: خروجی نمونهٔ درس «Dependency Injection» را با کد مقایسه کنید.",
        "از معماری بیش‌ازحد برای پروژه کوچک پرهیز کنید اما جریان داده و مالکیت وضعیت را از ابتدا روشن نگه دارید.",
        "kotlin");

    add(920,
        "Hilt",
        "این درس به موضوع «Hilt» در بخش معماری اندروید می‌پردازد. تفکیک نگرانی‌ها، MVVM و MVP و MVI، Clean Architecture، الگوی Repository و UseCase، تزریق وابستگی با Hilt و Koin، مدیریت وضعیت، StateFlow و SharedFlow، جمع‌آوری امن Flow در چرخه عمر، repeatOnLifecycle، Navigation، ماژول‌بندی، offline-first و تست اندروید را یاد می‌گیرید.",
        ["Hilt: مرز لایه‌ها و جریان داده از UI تا منبع داده را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Hilt: UI نباید به جزئیات منبع داده وابسته باشد و وضعیت باید یک منبع حقیقت واحد داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه ساده را با ViewModel، StateFlow و Repository طراحی کنید و تغییر وضعیت را تست نمایید."],
        "// @HiltAndroidApp class App : Application()\n// @Module @InstallIn(SingletonComponent::class)\n// object NetworkModule {\n//     @Provides fun provideClient(): OkHttpClient = OkHttpClient()\n// }\nfun main() {\n    println(\"Hilt وابستگی‌ها را در زمان کامپایل تولید می‌کند\")\n}\n// Kotlin lesson 920: Hilt",
        "خروجی نمونه:\nHilt وابستگی‌ها را در زمان کامپایل تولید می‌کند\nنکته: برای اجرا پلاگین Hilt و وابستگی dagger-hilt-android لازم است.",
        "از معماری بیش‌ازحد برای پروژه کوچک پرهیز کنید اما جریان داده و مالکیت وضعیت را از ابتدا روشن نگه دارید.",
        "kotlin");

    add(921,
        "Koin",
        "این درس به موضوع «Koin» در بخش معماری اندروید می‌پردازد. تفکیک نگرانی‌ها، MVVM و MVP و MVI، Clean Architecture، الگوی Repository و UseCase، تزریق وابستگی با Hilt و Koin، مدیریت وضعیت، StateFlow و SharedFlow، جمع‌آوری امن Flow در چرخه عمر، repeatOnLifecycle، Navigation، ماژول‌بندی، offline-first و تست اندروید را یاد می‌گیرید.",
        ["Koin: مرز لایه‌ها و جریان داده از UI تا منبع داده را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Koin: UI نباید به جزئیات منبع داده وابسته باشد و وضعیت باید یک منبع حقیقت واحد داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه ساده را با ViewModel، StateFlow و Repository طراحی کنید و تغییر وضعیت را تست نمایید."],
        "// val appModule = module {\n//     single { OkHttpClient() }\n//     viewModel { ProfileViewModel(get()) }\n// }\nfun main() {\n    println(\"Koin وابستگی‌ها را در زمان اجرا ثبت می‌کند\")\n}\n// Kotlin lesson 921: Koin",
        "خروجی نمونه:\nKoin وابستگی‌ها را در زمان اجرا ثبت می‌کند\nنکته: برای اجرا وابستگی koin-android لازم است.",
        "از معماری بیش‌ازحد برای پروژه کوچک پرهیز کنید اما جریان داده و مالکیت وضعیت را از ابتدا روشن نگه دارید.",
        "kotlin");

    add(922,
        "State Management",
        "این درس به موضوع «State Management» در بخش معماری اندروید می‌پردازد. تفکیک نگرانی‌ها، MVVM و MVP و MVI، Clean Architecture، الگوی Repository و UseCase، تزریق وابستگی با Hilt و Koin، مدیریت وضعیت، StateFlow و SharedFlow، جمع‌آوری امن Flow در چرخه عمر، repeatOnLifecycle، Navigation، ماژول‌بندی، offline-first و تست اندروید را یاد می‌گیرید.",
        ["State Management: مرز لایه‌ها و جریان داده از UI تا منبع داده را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "State Management: UI نباید به جزئیات منبع داده وابسته باشد و وضعیت باید یک منبع حقیقت واحد داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه ساده را با ViewModel، StateFlow و Repository طراحی کنید و تغییر وضعیت را تست نمایید."],
        "data class UiState(val loading: Boolean = false, val items: List<String> = emptyList())\n\nfun main() {\n    val state = UiState(loading = true).copy(loading = false, items = listOf(\"الف\"))\n    println(state)\n}\n// Kotlin lesson 922: State Management",
        "خروجی نمونه:\nUiState(loading=false, items=[الف])\nنکته: خروجی نمونهٔ درس «State Management» را با کد مقایسه کنید.",
        "از معماری بیش‌ازحد برای پروژه کوچک پرهیز کنید اما جریان داده و مالکیت وضعیت را از ابتدا روشن نگه دارید.",
        "kotlin");

    add(923,
        "StateFlow in Android",
        "این درس به موضوع «StateFlow in Android» در بخش معماری اندروید می‌پردازد. تفکیک نگرانی‌ها، MVVM و MVP و MVI، Clean Architecture، الگوی Repository و UseCase، تزریق وابستگی با Hilt و Koin، مدیریت وضعیت، StateFlow و SharedFlow، جمع‌آوری امن Flow در چرخه عمر، repeatOnLifecycle، Navigation، ماژول‌بندی، offline-first و تست اندروید را یاد می‌گیرید.",
        ["StateFlow in Android: مرز لایه‌ها و جریان داده از UI تا منبع داده را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "StateFlow in Android: UI نباید به جزئیات منبع داده وابسته باشد و وضعیت باید یک منبع حقیقت واحد داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه ساده را با ViewModel، StateFlow و Repository طراحی کنید و تغییر وضعیت را تست نمایید."],
        "import kotlinx.coroutines.flow.MutableStateFlow\n\nfun main() {\n    val uiState = MutableStateFlow(\"در حال بارگذاری\")\n    uiState.value = \"آماده\"\n    println(uiState.value)\n}\n// Kotlin lesson 923: StateFlow in Android",
        "خروجی نمونه:\nآماده\nنکته: خروجی نمونهٔ درس «StateFlow in Android» را با کد مقایسه کنید.",
        "از معماری بیش‌ازحد برای پروژه کوچک پرهیز کنید اما جریان داده و مالکیت وضعیت را از ابتدا روشن نگه دارید.",
        "kotlin");

    add(924,
        "SharedFlow in Android",
        "این درس به موضوع «SharedFlow in Android» در بخش معماری اندروید می‌پردازد. تفکیک نگرانی‌ها، MVVM و MVP و MVI، Clean Architecture، الگوی Repository و UseCase، تزریق وابستگی با Hilt و Koin، مدیریت وضعیت، StateFlow و SharedFlow، جمع‌آوری امن Flow در چرخه عمر، repeatOnLifecycle، Navigation، ماژول‌بندی، offline-first و تست اندروید را یاد می‌گیرید.",
        ["SharedFlow in Android: مرز لایه‌ها و جریان داده از UI تا منبع داده را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "SharedFlow in Android: UI نباید به جزئیات منبع داده وابسته باشد و وضعیت باید یک منبع حقیقت واحد داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه ساده را با ViewModel، StateFlow و Repository طراحی کنید و تغییر وضعیت را تست نمایید."],
        "import kotlinx.coroutines.flow.MutableSharedFlow\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val events = MutableSharedFlow<String>(extraBufferCapacity = 1)\n    events.emit(\"کلیک\")\n    println(events.replayCache)\n}\n// Kotlin lesson 924: SharedFlow in Android",
        "خروجی نمونه:\n[کلیک]\nنکته: برای رویدادهای یک‌بارمصرف از SharedFlow و برای وضعیت از StateFlow استفاده کنید.",
        "از معماری بیش‌ازحد برای پروژه کوچک پرهیز کنید اما جریان داده و مالکیت وضعیت را از ابتدا روشن نگه دارید.",
        "kotlin");

    add(925,
        "Flow Collection in Lifecycle",
        "این درس به موضوع «Flow Collection in Lifecycle» در بخش معماری اندروید می‌پردازد. تفکیک نگرانی‌ها، MVVM و MVP و MVI، Clean Architecture، الگوی Repository و UseCase، تزریق وابستگی با Hilt و Koin، مدیریت وضعیت، StateFlow و SharedFlow، جمع‌آوری امن Flow در چرخه عمر، repeatOnLifecycle، Navigation، ماژول‌بندی، offline-first و تست اندروید را یاد می‌گیرید.",
        ["Flow Collection in Lifecycle: مرز لایه‌ها و جریان داده از UI تا منبع داده را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Flow Collection in Lifecycle: UI نباید به جزئیات منبع داده وابسته باشد و وضعیت باید یک منبع حقیقت واحد داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه ساده را با ViewModel، StateFlow و Repository طراحی کنید و تغییر وضعیت را تست نمایید."],
        "// در Activity یا Fragment:\n// lifecycleScope.launch {\n//     repeatOnLifecycle(Lifecycle.State.STARTED) {\n//         viewModel.state.collect { render(it) }\n//     }\n// }\nfun main() {\n    println(\"جمع‌آوری Flow فقط در وضعیت STARTED ادامه دارد\")\n}\n// Kotlin lesson 925: Flow Collection in Lifecycle",
        "خروجی نمونه:\nجمع‌آوری Flow فقط در وضعیت STARTED ادامه دارد\nنکته: خروجی نمونهٔ درس «Flow Collection in Lifecycle» را با کد مقایسه کنید.",
        "از معماری بیش‌ازحد برای پروژه کوچک پرهیز کنید اما جریان داده و مالکیت وضعیت را از ابتدا روشن نگه دارید.",
        "kotlin");

    add(926,
        "repeatOnLifecycle",
        "این درس به موضوع «repeatOnLifecycle» در بخش معماری اندروید می‌پردازد. تفکیک نگرانی‌ها، MVVM و MVP و MVI، Clean Architecture، الگوی Repository و UseCase، تزریق وابستگی با Hilt و Koin، مدیریت وضعیت، StateFlow و SharedFlow، جمع‌آوری امن Flow در چرخه عمر، repeatOnLifecycle، Navigation، ماژول‌بندی، offline-first و تست اندروید را یاد می‌گیرید.",
        ["repeatOnLifecycle: مرز لایه‌ها و جریان داده از UI تا منبع داده را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "repeatOnLifecycle: UI نباید به جزئیات منبع داده وابسته باشد و وضعیت باید یک منبع حقیقت واحد داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه ساده را با ViewModel، StateFlow و Repository طراحی کنید و تغییر وضعیت را تست نمایید."],
        "import androidx.lifecycle.Lifecycle\nimport androidx.lifecycle.repeatOnLifecycle\n\nfun describe(state: Lifecycle.State): String =\n    if (state == Lifecycle.State.STARTED) \"شروع جمع‌آوری\" else \"توقف\"\n\nfun main() {\n    println(describe(Lifecycle.State.STARTED))\n}\n// Kotlin lesson 926: repeatOnLifecycle",
        "خروجی نمونه:\nشروع جمع‌آوری\nنکته: repeatOnLifecycle در هر ورود به وضعیت هدف، بلوک را دوباره اجرا می‌کند.",
        "از معماری بیش‌ازحد برای پروژه کوچک پرهیز کنید اما جریان داده و مالکیت وضعیت را از ابتدا روشن نگه دارید.",
        "kotlin");

    add(927,
        "Navigation Component",
        "این درس به موضوع «Navigation Component» در بخش معماری اندروید می‌پردازد. تفکیک نگرانی‌ها، MVVM و MVP و MVI، Clean Architecture، الگوی Repository و UseCase، تزریق وابستگی با Hilt و Koin، مدیریت وضعیت، StateFlow و SharedFlow، جمع‌آوری امن Flow در چرخه عمر، repeatOnLifecycle، Navigation، ماژول‌بندی، offline-first و تست اندروید را یاد می‌گیرید.",
        ["Navigation Component: مرز لایه‌ها و جریان داده از UI تا منبع داده را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Navigation Component: UI نباید به جزئیات منبع داده وابسته باشد و وضعیت باید یک منبع حقیقت واحد داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه ساده را با ViewModel، StateFlow و Repository طراحی کنید و تغییر وضعیت را تست نمایید."],
        "<navigation xmlns:android=\"http://schemas.android.com/apk/res/android\"\n    android:id=\"@+id/nav_graph\"\n    android:startDestination=\"@id/homeFragment\">\n\n    <fragment\n        android:id=\"@+id/homeFragment\"\n        android:name=\"com.example.app.HomeFragment\" />\n</navigation>\n<!-- Kotlin lesson 927: Navigation Component -->",
        "خروجی نمونه:\nگراف ناوبری با مقصد شروع تعریف شد.\nنکته: خروجی نمونهٔ درس «Navigation Component» را با کد مقایسه کنید.",
        "از معماری بیش‌ازحد برای پروژه کوچک پرهیز کنید اما جریان داده و مالکیت وضعیت را از ابتدا روشن نگه دارید.",
        "xml");

    add(928,
        "Modular Android Architecture",
        "این درس به موضوع «Modular Android Architecture» در بخش معماری اندروید می‌پردازد. تفکیک نگرانی‌ها، MVVM و MVP و MVI، Clean Architecture، الگوی Repository و UseCase، تزریق وابستگی با Hilt و Koin، مدیریت وضعیت، StateFlow و SharedFlow، جمع‌آوری امن Flow در چرخه عمر، repeatOnLifecycle، Navigation، ماژول‌بندی، offline-first و تست اندروید را یاد می‌گیرید.",
        ["Modular Android Architecture: مرز لایه‌ها و جریان داده از UI تا منبع داده را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Modular Android Architecture: UI نباید به جزئیات منبع داده وابسته باشد و وضعیت باید یک منبع حقیقت واحد داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه ساده را با ViewModel، StateFlow و Repository طراحی کنید و تغییر وضعیت را تست نمایید."],
        "// :core:common\n// :core:data\n// :feature:home\n// :feature:profile\necho \"ماژول‌های قابلیت از هسته جدا شدند\"\n# Kotlin lesson 928: Modular Android Architecture",
        "خروجی نمونه:\nماژول‌های قابلیت از هسته جدا شدند\nنکته: خروجی نمونهٔ درس «Modular Android Architecture» را با کد مقایسه کنید.",
        "از معماری بیش‌ازحد برای پروژه کوچک پرهیز کنید اما جریان داده و مالکیت وضعیت را از ابتدا روشن نگه دارید.",
        "bash");

    add(929,
        "Offline-First Architecture",
        "این درس به موضوع «Offline-First Architecture» در بخش معماری اندروید می‌پردازد. تفکیک نگرانی‌ها، MVVM و MVP و MVI، Clean Architecture، الگوی Repository و UseCase، تزریق وابستگی با Hilt و Koin، مدیریت وضعیت، StateFlow و SharedFlow، جمع‌آوری امن Flow در چرخه عمر، repeatOnLifecycle، Navigation، ماژول‌بندی، offline-first و تست اندروید را یاد می‌گیرید.",
        ["Offline-First Architecture: مرز لایه‌ها و جریان داده از UI تا منبع داده را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Offline-First Architecture: UI نباید به جزئیات منبع داده وابسته باشد و وضعیت باید یک منبع حقیقت واحد داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه ساده را با ViewModel، StateFlow و Repository طراحی کنید و تغییر وضعیت را تست نمایید."],
        "data class Article(val title: String, val cached: Boolean)\n\nclass ArticleRepository {\n    private var local: Article? = Article(\"آموزش Kotlin\", true)\n    fun load(): Article = local ?: Article(\"از سرور\", false)\n}\n\nfun main() {\n    println(ArticleRepository().load())\n}\n// Kotlin lesson 929: Offline-First Architecture",
        "خروجی نمونه:\nArticle(title=آموزش Kotlin, cached=true)\nنکته: خروجی نمونهٔ درس «Offline-First Architecture» را با کد مقایسه کنید.",
        "از معماری بیش‌ازحد برای پروژه کوچک پرهیز کنید اما جریان داده و مالکیت وضعیت را از ابتدا روشن نگه دارید.",
        "kotlin");

    add(930,
        "Android Testing with Kotlin",
        "این درس به موضوع «Android Testing with Kotlin» در بخش معماری اندروید می‌پردازد. تفکیک نگرانی‌ها، MVVM و MVP و MVI، Clean Architecture، الگوی Repository و UseCase، تزریق وابستگی با Hilt و Koin، مدیریت وضعیت، StateFlow و SharedFlow، جمع‌آوری امن Flow در چرخه عمر، repeatOnLifecycle، Navigation، ماژول‌بندی، offline-first و تست اندروید را یاد می‌گیرید.",
        ["Android Testing with Kotlin: مرز لایه‌ها و جریان داده از UI تا منبع داده را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Android Testing with Kotlin: UI نباید به جزئیات منبع داده وابسته باشد و وضعیت باید یک منبع حقیقت واحد داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک صفحه ساده را با ViewModel، StateFlow و Repository طراحی کنید و تغییر وضعیت را تست نمایید."],
        "import kotlin.test.assertEquals\n\nfun totalPrice(items: List<Int>): Int = items.sum()\n\nfun main() {\n    assertEquals(300, totalPrice(listOf(100, 200)))\n    println(\"تست واحد موفق بود\")\n}\n// Kotlin lesson 930: Android Testing with Kotlin",
        "خروجی نمونه:\nتست واحد موفق بود\nنکته: خروجی نمونهٔ درس «Android Testing with Kotlin» را با کد مقایسه کنید.",
        "از معماری بیش‌ازحد برای پروژه کوچک پرهیز کنید اما جریان داده و مالکیت وضعیت را از ابتدا روشن نگه دارید.",
        "kotlin");

})();
