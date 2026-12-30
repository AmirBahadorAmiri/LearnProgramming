(function () {
    const add = kotlinGroup('Kotlin Coroutines and Asynchronous Programming');

    add(418, 'Asynchronous Programming', 'برنامه‌نویسی ناهمگام به کد اجازه می‌دهد بدون متوقف کردن کل برنامه منتظر عملیات زمان‌بر مثل شبکه یا دیسک بماند. در کاتلین این کار با coroutineها و توابع suspend به‌صورت خوانا و شبیه کد همگام انجام می‌شود.',
        ['عملیات ناهمگام نتیجه را بعداً آماده می‌کنند.', 'کد ناهمگام خوب از callbackهای تودرتو جلوگیری می‌کند.', 'کاتلین با coroutine این کار را در سطح زبان ممکن کرده است.'],
        String.raw`import kotlinx.coroutines.*

suspend fun loadData(): String {
    delay(100)
    return "data loaded"
}

fun main() = runBlocking {
    println("Loading...")
    println(loadData())
}`,
        String.raw`Loading...
data loaded`,
        'coroutineها کد ناهمگام را مانند کد ترتیبی می‌نویسند، اما هم‌روندی درونی را حفظ می‌کنند.');

    add(419, 'Concurrency', 'هم‌روندی یا concurrency یعنی چند کار در بازهٔ زمانی یکسان پیش می‌روند و می‌توانند شروع و پایان‌شان در هم تنیده باشد. در کاتلین coroutineها هم‌روندی سبک‌وزن را بدون ساخت یک thread جدید برای هر کار ممکن می‌کنند.',
        ['هم‌روندی دربارهٔ رسیدگی هم‌زمان به چند کار است.', 'coroutineها روی تعداد کمی thread اجرا می‌شوند.', 'کد هم‌روند ممکن است از نظر ترتیب خروجی قابل پیش‌بینی نباشد.'],
        String.raw`import kotlinx.coroutines.*

fun main() = runBlocking {
    val job1 = launch {
        delay(100)
        println("Task 1 done")
    }
    val job2 = launch {
        delay(50)
        println("Task 2 done")
    }
    joinAll(job1, job2)
    println("All done")
}`,
        String.raw`Task 2 done
Task 1 done
All done`,
        'هم‌روندی به معنی سرعت بیشتر نیست؛ هدف جلوگیری از بیکار ماندن برنامه در انتظار است.');

    add(420, 'Parallelism', 'موازی‌سازی یا parallelism یعنی چند کار واقعاً در یک زمان روی چند هستهٔ CPU اجرا شوند. در کاتلین می‌توان با Dispatchers.Default و async کارهای محاسباتی را موازی کرد.',
        ['موازی‌سازی نیازمند چند هسته یا امکان اجرای هم‌زمان است.', 'coroutineهای CPU-bound را روی Dispatchers.Default اجرا کنید.', 'هم‌روندی و موازی‌سازی مفاهیم مرتبط اما متفاوت‌اند.'],
        String.raw`import kotlinx.coroutines.*

suspend fun heavy(n: Int): Int {
    delay(50)
    return n * n
}

fun main() = runBlocking {
    val results = listOf(1, 2, 3, 4).map { value ->
        async(Dispatchers.Default) { heavy(value) }
    }.awaitAll()
    println(results)
}`,
        String.raw`[1, 4, 9, 16]`,
        'برای عملیات ورودی/خروجی از Dispatchers.IO و برای محاسبات CPU از Dispatchers.Default استفاده کنید.');

    add(421, 'Kotlin Coroutines', 'Coroutineها مکانیزم هم‌روندی سبک‌وزن در کاتلین هستند که با تعلیق (suspend) به‌جای ساخت thread جدید اجرا می‌شوند. کتابخانهٔ kotlinx-coroutines-core این قابلیت‌ها را با builders، Dispatcher و Flow فراهم می‌کند.',
        ['coroutine می‌تواند روی threadهای موجود جابه‌جا شود.', 'برای استفاده باید وابستگی kotlinx-coroutines-core را اضافه کنید.', 'coroutineها با ساختار Structured Concurrency مدیریت می‌شوند.'],
        String.raw`// build.gradle.kts dependency:
// implementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.9.0")

import kotlinx.coroutines.*

fun main() = runBlocking {
    launch {
        delay(100)
        println("From coroutine")
    }
    println("Main finished")
}`,
        String.raw`Main finished
From coroutine`,
        'همیشه dependency نسخه‌دار مناسب پروژه را در build script اضافه کنید.');

    add(422, 'Coroutine Basics', 'پایه‌ای‌ترین شکل استفاده از coroutine با یک builder مانند runBlocking یا launch شروع می‌شود. درون coroutine می‌توان از توابع suspending مثل delay استفاده کرد و builder تا پایان کار منتظر می‌ماند.',
        ['runBlocking برای پل زدن از کد معمولی به coroutine است.', 'delay یک توقف non-blocking است.', 'launch کار را در پس‌زمینه شروع می‌کند و Job برمی‌گرداند.'],
        String.raw`import kotlinx.coroutines.*

fun main() = runBlocking {
    println("Start")
    launch {
        delay(100)
        println("Inside launch")
    }
    println("End of runBlocking body")
}`,
        String.raw`Start
End of runBlocking body
Inside launch`,
        'delay به thread اجازه می‌دهد کارهای دیگر را انجام دهد؛ از Thread.sleep در کد coroutine استفاده نکنید.');

    add(423, 'Coroutine Builders', 'Builderهای coroutine توابعی هستند که یک coroutine جدید می‌سازند و اجرای آن را شروع می‌کنند: runBlocking، launch، async، produce و withContext. انتخاب builder به این بستگی دارد که نتیجه می‌خواهید، پس‌زمینه یا محدودهٔ ساختاریافته.',
        ['runBlocking کد را تا پایان coroutine مسدود می‌کند.', 'launch یک Job برمی‌گرداند.', 'async یک Deferred برمی‌گرداند که await دارد.'],
        String.raw`import kotlinx.coroutines.*

fun main() = runBlocking {
    val job = launch {
        delay(50)
        println("launch done")
    }
    val deferred = async {
        delay(30)
        "async result"
    }
    println(deferred.await())
    job.join()
}`,
        String.raw`async result
launch done`,
        'launch برای کار با عارضهٔ جانبی و async برای کار دارای مقدار بازگشتی است.');

    add(424, 'launch', 'تابع launch یک coroutine جدید در scope جاری شروع می‌کند و Job برمی‌گرداند. این builder برای کارهای fire-and-forget یا کارهایی که نتیجه‌شان را از طریق عارضهٔ جانبی به اشتراک می‌گذارند مناسب است.',
        ['launch اجرای coroutine را فوراً زمان‌بندی می‌کند.', 'خروجی Job برای join، cancel و بررسی وضعیت است.', 'استثنای مدیریت‌نشده در launch به والد منتشر می‌شود.'],
        String.raw`import kotlinx.coroutines.*

fun main() = runBlocking {
    val job = launch {
        println("Job started")
        delay(100)
        println("Job finished")
    }
    println("Waiting")
    job.join()
    println("Done")
}`,
        String.raw`Waiting
Job started
Job finished
Done`,
        'اگر به پایان کار قبل از ادامه نیاز دارید، join را صدا بزنید یا coroutineScope/runBlocking را نگه دارید.');

    add(425, 'async', 'تابع async یک coroutine جدید می‌سازد و Deferred<T> برمی‌گرداند که نمایندهٔ مقدار آیندهٔ محاسبه است. از async برای محاسبات هم‌زمان و موازی که به نتیجه نیاز داریم استفاده می‌شود.',
        ['async برای محاسبهٔ مقدار است، نه عارضهٔ جانبی.', 'await نتیجه را برمی‌گرداند یا استثنا را دوباره پرتاب می‌کند.', 'async روی scope والد وابسته است و باید join/await شود.'],
        String.raw`import kotlinx.coroutines.*

fun main() = runBlocking {
    val deferred = async {
        delay(100)
        21 * 2
    }
    println("Computed later")
    println(deferred.await())
}`,
        String.raw`Computed later
42`,
        'asyncهای بی‌والد را همیشه await یا join کنید تا استثناها گم نشوند.');

    add(426, 'await', 'متد await روی Deferred تا آماده شدن نتیجه متوقف می‌شود و مقدار یا استثنای آن را برمی‌گرداند. اگر Deferred قبلاً کامل شده باشد، await بلافاصله مقدار را می‌دهد.',
        ['await یک تابع suspending است و فقط داخل coroutine قابل فراخوانی است.', 'await دوباره قابل فراخوانی است و مقدار ذخیره‌شده را می‌دهد.', 'استثنای async هنگام await پرتاب می‌شود.'],
        String.raw`import kotlinx.coroutines.*

fun main() = runBlocking {
    val first = async { delay(80); "first" }
    val second = async { delay(30); "second" }
    println(second.await())
    println(first.await())
    println(first.await())
}`,
        String.raw`second
first
first`,
        'چند async را هم‌زمان شروع کنید و await را نزدیک محلی که نتیجه لازم است قرار دهید.');

    add(427, 'runBlocking', 'تابع runBlocking یک coroutine می‌سازد و thread جاری را تا پایان آن مسدود نگه می‌دارد. این builder بیشتر برای main، تست‌ها یا پل زدن کد معمولی به کد suspending استفاده می‌شود، نه داخل coroutine دیگر.',
        ['runBlocking thread جاری را block می‌کند.', 'در داخل coroutine دیگر معمولاً استفاده از آن اشتباه است.', 'برای تست و برنامه‌های کنسولی کوتاه رایج است.'],
        String.raw`import kotlinx.coroutines.*

suspend fun greet(): String {
    delay(50)
    return "Hello from suspend"
}

fun main() = runBlocking {
    println(greet())
}`,
        String.raw`Hello from suspend`,
        'در کد production داخل coroutine از coroutineScope یا withContext استفاده کنید نه runBlocking.');

    add(428, 'Coroutine Scope', 'CoroutineScope هم محدودهٔ عمر coroutineها را مشخص می‌کند و هم ساختار والد-فرزند را نگه می‌دارد. هر coroutine متعلق به یک scope است و اگر scope لغو شود، همهٔ فرزندانش لغو می‌شوند.',
        ['coroutineScope یک scope می‌سازد و تا پایان فرزندان منتظر می‌ماند.', 'با CoroutineScope(dispatcher).launch می‌توان scope مستقل ساخت.', 'scope.parent و Job سلسله‌مراتب را مدیریت می‌کنند.'],
        String.raw`import kotlinx.coroutines.*

suspend fun compute(): Int = coroutineScope {
    val a = async { delay(50); 10 }
    val b = async { delay(30); 20 }
    a.await() + b.await()
}

fun main() = runBlocking {
    println(compute())
}`,
        String.raw`30`,
        'scope را همراه با چرخهٔ عمر مالکش (Activity، ViewModel، Application) مدیریت کنید تا coroutine زامبی نماند.');

    add(429, 'GlobalScope', 'GlobalScope یک scope سراسری و بی‌والد است که coroutineهای داخل آن تا پایان عمر برنامه زنده می‌مانند. استفاده از آن نامناسب تلقی می‌شود چون مدیریت خطا، لغو و چرخهٔ عمر را دشوار می‌کند و به‌صورت آزمایشی/ظریف علامت خورده است.',
        ['GlobalScope والد ساختاریافته ندارد.', 'لغو کردن آن coroutineها را به‌طور خودکار مدیریت نمی‌کند.', 'در کد جدید به‌جای آن از scope مشخص استفاده کنید.'],
        String.raw`import kotlinx.coroutines.*

@OptIn(DelicateCoroutinesApi::class)
fun main() = runBlocking {
    GlobalScope.launch {
        delay(100)
        println("global task done")
    }
    delay(300)
    println("main done")
}`,
        String.raw`global task done
main done`,
        'برای کار پس‌زمینهٔ کنترل‌شده از Application scope یا lifecycleScope/ViewModelScope استفاده کنید.');

    add(430, 'Structured Concurrency', 'هم‌روندی ساختاریافته یعنی هر coroutine در یک scope مشخص با والد معلوم شروع شود و scope تا پایان همهٔ فرزندان منتظر بماند. این قاعده لغو، انتشار خطا و آزادسازی منابع را قابل پیش‌بینی می‌کند.',
        ['والد تا پایان فرزندان صبر می‌کند.', 'خطای یک فرزند باعث لغو خواهر و برادرها می‌شود.', 'لغو والد به همهٔ فرزندان منتقل می‌شود.'],
        String.raw`import kotlinx.coroutines.*

fun main() = runBlocking {
    coroutineScope {
        launch {
            delay(80)
            println("child 1")
        }
        launch {
            delay(40)
            println("child 2")
        }
        println("scope started")
    }
    println("scope finished")
}`,
        String.raw`scope started
child 2
child 1
scope finished`,
        'coroutine فرزند را هرگز از scope جدا نکنید؛ همین کار کوچک بیشتر خطاهای هم‌روندی را حذف می‌کند.');

    add(431, 'Suspending Functions', 'تابع suspending تابعی است که می‌تواند اجرای coroutine را موقتاً متوقف کند و بعداً ادامه دهد، بدون اینکه thread را مسدود کند. چنین تابعی فقط از داخل coroutine یا تابع suspending دیگر قابل فراخوانی است.',
        ['اعلان آن با کلیدواژهٔ suspend است.', 'می‌تواند تابع suspending دیگر را صدا بزند.', 'از کد معمولی فقط از طریق builder قابل فراخوانی است.'],
        String.raw`import kotlinx.coroutines.*

suspend fun fetchUser(id: Int): String {
    delay(100)
    return "User $id"
}

fun main() = runBlocking {
    val user = fetchUser(7)
    println(user)
}`,
        String.raw`User 7`,
        'تابع suspending را وقتی بنویسید که واقعاً عملیات تعلیق‌شدنی دارد؛ وگرنه تابع معمولی کافی است.');

    add(432, 'suspend Modifier', 'کلیدواژهٔ suspend در اعلان تابع نشان می‌دهد تابع می‌تواند تعلیق شود و فراخوانی آن نیازمند زمینهٔ coroutine است. این modifier در سطح Kotlin نوع عملکردی را محدود می‌کند اما در امضای bytecode با Continuation نمایش داده می‌شود.',
        ['suspend قبل از fun نوشته می‌شود.', 'تابع suspend را می‌توان روی هر thread صدا زد.', 'توابع inline کردن suspend نیاز به دقت دارد.'],
        String.raw`import kotlinx.coroutines.*

suspend fun greet(name: String): String {
    delay(50)
    return "Hello, $name"
}

fun main() {
    runBlocking {
        println(greet("Sara"))
    }
}`,
        String.raw`Hello, Sara`,
        'اگر تابعی هیچ suspend function دیگری را صدا نمی‌زند و تعلیق هم ندارد، suspend اضافه نکنید.');

    add(433, 'Coroutine Context', 'زمینهٔ coroutine یا CoroutineContext مجموعه‌ای از عناصر مثل Job، Dispatcher، CoroutineName و CoroutineExceptionHandler است. این عناصر با عملگر + ترکیب می‌شوند و از طریق coroutineContext درون coroutine قابل دسترسی‌اند.',
        ['Job چرخهٔ عمر را کنترل می‌کند.', 'Dispatcher تعیین می‌کند روی کدام thread یا pool اجرا شود.', 'CoroutineName نام coroutine را برای دیباگ تنظیم می‌کند.'],
        String.raw`import kotlinx.coroutines.*

fun main() = runBlocking {
    val context = CoroutineName("worker") + Dispatchers.Default
    val job = launch(context) {
        println(coroutineContext[CoroutineName]?.name)
    }
    job.join()
}`,
        String.raw`worker`,
        'از CoroutineName و context واضح برای دیباگ استفاده کنید؛ عناصر ناشناخته را ساده نگه دارید.');

    add(434, 'Coroutine Dispatchers', 'Dispatcherها مشخص می‌کنند coroutine روی کدام thread یا استخر threadها اجرا شود. کاتلین Dispatchers.Default، IO، Main و Unconfined را فراهم می‌کند و می‌توان dispatcher سفارشی نیز ساخت.',
        ['Default برای کار CPU-bound است.', 'IO برای عملیات ورودی/خروجی و شبکه بهینه شده است.', 'Main روی thread اصلی UI اجرا می‌کند.'],
        String.raw`import kotlinx.coroutines.*

fun main() = runBlocking {
    val a = withContext(Dispatchers.Default) { "default" }
    val b = withContext(Dispatchers.IO) { "io" }
    println(a)
    println(b)
}`,
        String.raw`default
io`,
        'Dispatchers.Main فقط روی پلتفرم‌هایی با تأمین‌کنندهٔ thread اصلی (Android، Swing) در دسترس است.');

    add(435, 'Dispatchers.Default', 'Dispatchers.Default یک استخر thread مشترک برای کارهای محاسباتی CPU-bound است که اندازهٔ آن معمولاً به تعداد هسته‌های CPU محدود می‌شود. برای محاسبات سنگین، مرتب‌سازی و پردازش داده از آن استفاده کنید.',
        ['اندازهٔ pool معمولاً برابر تعداد هسته‌ها (حداقل ۲) است.', 'برای CPU-bound مناسب است نه برای block طولانی.', 'با async(Dispatchers.Default) می‌توان محاسبات را موازی کرد.'],
        String.raw`import kotlinx.coroutines.*

fun main() = runBlocking {
    val result = (1..4).map { n ->
        async(Dispatchers.Default) {
            delay(20)
            n * n
        }
    }.awaitAll()
    println(result)
}`,
        String.raw`[1, 4, 9, 16]`,
        'در Default عملیات مسدودکننده مثل readLine یا I/O سنگین را اجرا نکنید؛ از IO استفاده کنید.');

    add(436, 'Dispatchers.IO', 'Dispatchers.IO یک استخر thread مخصوص عملیات ورودی/خروجی و مسدودکننده است که می‌تواند threadهای بیشتری را برای انتظار هم‌زمان ایجاد یا استفاده کند. فایل، شبکه و دیتابیس روی آن اجرا می‌شوند.',
        ['برای کارهای blocking مثل فایل و شبکه طراحی شده است.', 'اندازهٔ pool آن پویا و بزرگ‌تر از Default است.', 'با withContext(Dispatchers.IO) کد مسدودکننده را ایزوله کنید.'],
        String.raw`import kotlinx.coroutines.*

suspend fun loadFromDisk(): String = withContext(Dispatchers.IO) {
    // Blocking I/O would run here.
    "file content"
}

fun main() = runBlocking {
    println(loadFromDisk())
}`,
        String.raw`file content`,
        'اگر عملیات I/O خودش suspend است (مثل برخی کتابخانه‌های async)، نیازی به IO خارجی نیست.');

    add(437, 'Dispatchers.Main', 'Dispatchers.Main coroutine را روی thread اصلی برنامه اجرا می‌کند که در Android همان main/UI thread است. این dispatcher برای به‌روزرسانی رابط کاربری استفاده می‌شود و در JVM دسکتاپ نیاز به تأمین‌کنندهٔ جداگانه مثل kotlinx-coroutines-swing دارد.',
        ['در Android باید kotlinx-coroutines-android در dependency باشد.', 'هرگز کار سنگین را روی Main انجام ندهید.', 'withContext(Dispatchers.Main) برای بازگشت به UI مفید است.'],
        String.raw`import kotlinx.coroutines.*

suspend fun updateUi() {
    withContext(Dispatchers.Main) {
        // Update UI controls here
        println("UI updated")
    }
}

fun main() = runBlocking {
    updateUi()
}`,
        String.raw`UI updated`,
        'برای دسترسی به UI از ViewModelScope و dispatcher اصلی استفاده کنید و عملیات داده را روی IO/Default نگه دارید.');

    add(438, 'Coroutine Job', 'هر coroutine با اجرای launch یا async یک Job دارد که نمایندهٔ کار و چرخهٔ عمر آن است. Job می‌تواند active، completed، cancelling یا cancelled باشد و از join، cancel و cancelAndJoin پشتیبانی می‌کند.',
        ['launch یک Job برمی‌گرداند.', 'Job والد و فرزندان را به‌صورت سلسله‌مراتبی مدیریت می‌کند.', 'cancelAndJoin لغو را درخواست و پایان آن را انتظار می‌کشد.'],
        String.raw`import kotlinx.coroutines.*

fun main() = runBlocking {
    val job = launch {
        delay(1000)
        println("not reached")
    }
    println(job.isActive)
    job.cancelAndJoin()
    println(job.isCancelled)
}`,
        String.raw`true
true`,
        'Job را جایی که مسئولیت چرخهٔ عمر دارید نگه دارید؛ فرزندان را خودسرانه cancel نکنید مگر منطق برنامه اقتضا کند.');
})();
