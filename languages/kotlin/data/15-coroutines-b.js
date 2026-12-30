(function () {
    const add = kotlinGroup('Kotlin Coroutines and Asynchronous Programming');

    add(439, 'Deferred', 'Deferred یک Job با نتیجه است که توسط async ساخته می‌شود. این شیء هم چرخهٔ عمر coroutine را مدیریت می‌کند و هم نتیجهٔ آیندهٔ محاسبه را از طریق await در اختیار می‌گذارد.', 
        ['Deferred<T> از Job ارث می‌برد و مقدار T را نگه می‌دارد.', 'await نتیجه را برمی‌گرداند و در صورت خطا استثنا را پرتاب می‌کند.', 'می‌توان Deferred را لغو کرد یا با join منتظر پایانش ماند.'],
        String.raw`import kotlinx.coroutines.*

fun main() = runBlocking {
    val deferred: Deferred<String> = async {
        delay(50)
        "ready"
    }
    println(deferred.isActive)
    println(deferred.await())
    println(deferred.isCompleted)
}`,
        String.raw`true
ready
true`,
        'وقتی نتیجهٔ coroutine را لازم دارید از Deferred استفاده کنید؛ برای کارهای بدون نتیجه Job کافی است.');

    add(440, 'Coroutine Cancellation', 'لغو coroutine با صدا زدن cancel روی Job یا Deferred انجام می‌شود. لغو مشارکتی است: نقاط تعلیق مانند delay و yield وضعیت لغو را بررسی می‌کنند و CancellationException پرتاب می‌کنند تا coroutine متوقف شود.', 
        ['cancel درخواست لغو را ثبت می‌کند.', 'توابع suspending استاندارد در نقاط تعلیق لغو را بررسی می‌کنند.', 'بعد از لغو، job.isCancelled برابر true است.'],
        String.raw`import kotlinx.coroutines.*

fun main() = runBlocking {
    val job = launch {
        try {
            repeat(100) { i ->
                println("working $i")
                delay(100)
            }
        } finally {
            println("cleanup done")
        }
    }
    delay(250)
    job.cancelAndJoin()
    println("cancelled=" + job.isCancelled)
}`,
        String.raw`working 0
working 1
working 2
cleanup done
cancelled=true`,
        'در finally بلوک لغو، از توابع suspending استفاده نکنید مگر داخل withContext(NonCancellable).');

    add(441, 'Cancellation and Timeouts', 'لغو با تایم‌اوت با توابع withTimeout و withTimeoutOrNull انجام می‌شود. if عمل داخل محدوده از زمان تعیین‌شده بیشتر طول بکشد، coroutine لغو می‌شود و TimeoutCancellationException پرتاب می‌گردد یا null برمی‌گردد.', 
        ['withTimeout میلی‌ثانیه‌ها را به‌عنوان محدودیت می‌گیرد و در صورت اتمام استثنا می‌دهد.', 'withTimeoutOrNull در صورت تایم‌اوت null برمی‌گرداند.', 'تایم‌اوت برای درخواست‌های شبکه و انتظارهای محدود مناسب است.'],
        String.raw`import kotlinx.coroutines.*

fun main() = runBlocking {
    val fast = withTimeoutOrNull(200) {
        delay(50)
        "fast result"
    }
    println(fast)

    val slow = withTimeoutOrNull(100) {
        delay(500)
        "slow result"
    }
    println(slow)

    try {
        withTimeout(100) {
            delay(500)
        }
    } catch (e: TimeoutCancellationException) {
        println("timed out")
    }
}`,
        String.raw`fast result
null
timed out`,
        'در کد واقعی مقدار تایم‌اوت را بر اساس SLA یا تجربهٔ شبکه انتخاب کنید، نه عدد ثابت تصادفی.');

    add(442, 'withContext', 'تابع withContext زمینهٔ اجرای یک بلوک suspending را تغییر می‌دهد و پس از پایان، نتیجه را برمی‌گرداند. رایج‌ترین کاربرد آن جابه‌جایی بین dispatcherها مثل رفتن از Main به IO و برگشت است.', 
        ['withContext یک تابع suspending است و نتیجهٔ بلوک را برمی‌گرداند.', 'می‌توان dispatcher یا عناصر دیگری مثل CoroutineName را اضافه کرد.', 'لغو و ساختار scope والد حفظ می‌شود.'],
        String.raw`import kotlinx.coroutines.*

suspend fun readData(): String = withContext(Dispatchers.IO) {
    delay(20)
    "data from IO"
}

fun main() = runBlocking {
    println("start")
    val text = readData()
    println(text)
    println("end")
}`,
        String.raw`start
data from IO
end`,
        'withContext را جایگزین ساخت coroutine جدید نکنید؛ این تابع همان coroutine را روی زمینهٔ دیگر ادامه می‌دهد.');

    add(443, 'Coroutine Exception Handling', 'استثناهای مدیریت‌نشده در coroutineها بسته به builder رفتار متفاوتی دارند. در launch خطا به والد منتشر می‌شود و برنامه یا scope را می‌شکند؛ در async خطا تا زمان await نگه داشته می‌شود. try/catch، CoroutineExceptionHandler و supervisorScope ابزارهای اصلی مدیریت‌اند.', 
        ['try/catch داخل coroutine خطای همان بخش را می‌گیرد.', 'برای async باید در await یا با try/catch خطا را مدیریت کرد.', 'استثناهای CancellationException را معمولاً نباید بلعید.'],
        String.raw`import kotlinx.coroutines.*

fun main() = runBlocking {
    val result = async {
        delay(30)
        throw IllegalStateException("async failed")
    }
    try {
        println(result.await())
    } catch (e: IllegalStateException) {
        println("caught: " + e.message)
    }
    println("still running")
}`,
        String.raw`caught: async failed
still running`,
        'خطا را در نزدیک‌ترین محل معنادار catch کنید و از catch کردن CancellationException بدون دلیل بپرهیزید.');

    add(444, 'CoroutineExceptionHandler', 'CoroutineExceptionHandler یک عنصر زمینه است که استثناهای مدیریت‌نشدهٔ coroutineهای launch را در scopeهای ریشه‌ای می‌گیرد. این handler جای try/catch را نمی‌گیرد، بلکه برای لاگ کردن و جلوگیری از کرش ناخواسته در سطح بالا استفاده می‌شود.', 
        ['handler با CoroutineExceptionHandler { context, exception -> ... } ساخته می‌شود.', 'فقط روی coroutineهای ریشه‌ای (والد) اثر دارد.', 'برای async نتیجه در Deferred است و handler آن را نمی‌گیرد.'],
        String.raw`import kotlinx.coroutines.*

fun main() = runBlocking {
    val handler = CoroutineExceptionHandler { _, e ->
        println("handled: " + e.message)
    }
    val scope = CoroutineScope(Dispatchers.Default + handler)
    scope.launch {
        throw RuntimeException("boom")
    }
    delay(100)
    scope.cancel()
    println("finished")
}`,
        String.raw`handled: boom
finished`,
        'handler را برای لاگ و گزارش‌دهی سراسری به کار ببرید، نه برای ادامه دادن برنامه به شکل نامطمئن پس از خطا.');

    add(445, 'SupervisorJob', 'SupervisorJob نوعی Job است که خطای یکی از فرزندان باعث لغو فرزندان دیگر یا خود آن نمی‌شود. این نوع Job برای scopeهایی مناسب است که چند کار مستقل را مدیریت می‌کنند و شکست یک کار نباید بقیه را متوقف کند.', 
        ['در SupervisorJob شکست یک فرزند به والد منتشر نمی‌شود.', 'هر فرزند همچنان می‌تواند خودش لغو یا شکست بخورد.', 'برای scope والد و چرخهٔ عمر مشخص تعریف کنید.'],
        String.raw`import kotlinx.coroutines.*

fun main() = runBlocking {
    val handler = CoroutineExceptionHandler { _, e ->
        println("first failed: " + e.message)
    }
    val scope = CoroutineScope(SupervisorJob() + Dispatchers.Default + handler)
    val first = scope.launch {
        throw IllegalStateException("first failed")
    }
    val second = scope.launch {
        delay(50)
        println("second still runs")
    }
    first.join()
    second.join()
    println("parent active=" + scope.isActive)
    scope.cancel()
}`,
        String.raw`first failed: first failed
second still runs
parent active=true`,
        'اگر خطای یک کار باید کل گروه را متوقف کند، از Job معمولی یا coroutineScope استفاده کنید نه SupervisorJob.');

    add(446, 'supervisorScope', 'تابع supervisorScope یک محدودهٔ ساختاریافته با SupervisorJob می‌سازد که خطای فرزندان را به بیرون منتشر نمی‌کند. خود تابع تا پایان همهٔ فرزندان منتظر می‌ماند و هر شکست را می‌توان جداگانه مدیریت کرد.', 
        ['supervisorScope از supervisorJob داخلی استفاده می‌کند.', 'خطای یک فرزند، خواهر و برادرها را لغو نمی‌کند.', 'تابع suspending است و مقدار آخرین عبارت را برمی‌گرداند.'],
        String.raw`import kotlinx.coroutines.*

fun main() = runBlocking {
    val handler = CoroutineExceptionHandler { _, e ->
        println("handled: " + e.message)
    }
    supervisorScope {
        val failing = launch(handler) {
            delay(30)
            throw RuntimeException("child failed")
        }
        val healthy = launch {
            delay(80)
            println("healthy child completed")
        }
        failing.join()
        healthy.join()
    }
    println("scope complete")
}`,
        String.raw`handled: child failed
healthy child completed
scope complete`,
        'در supervisorScope خطای فرزند را با try/catch یا handler مدیریت کنید تا خطای بی‌صدا از دست نرود.');

    add(447, 'Coroutine Channels', 'Channel یک صف ارتباطی بین coroutineها است که مقادیر را با send و receive منتقل می‌کند. channel برای جریان داده‌های متوالی بین تولیدکننده و مصرف‌کننده و هماهنگی هم‌روندی مناسب است.', 
        ['send مقدار را به صف اضافه می‌کند و در صورت پر بودن می‌تواند suspend شود.', 'receive مقدار بعدی را دریافت می‌کند و در صورت خالی بودن منتظر می‌ماند.', 'بستن channel با close نشان می‌دهد دادهٔ بیشتری نخواهد آمد.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.channels.*

fun main() = runBlocking {
    val channel = Channel<Int>()
    val producer = launch {
        for (i in 1..3) {
            channel.send(i * 10)
        }
        channel.close()
    }
    for (value in channel) {
        println(value)
    }
    producer.join()
}`,
        String.raw`10
20
30`,
        'channel را بعد از استفاده close کنید و از receive در حلقه با پشتیبانی از بسته‌شدن آن استفاده نمایید.');

    add(448, 'Channel Types', 'Channelها انواع مختلفی بر اساس ظرفیت دارند: Rendezvous بدون بافر، Buffered با اندازه مشخص، Conflated که فقط آخرین مقدار را نگه می‌دارد و UNLIMITED با صف نامحدود. انتخاب نوع بر رفتار هماهنگی و فشار حافظه اثر می‌گذارد.', 
        ['Channel() یا Rendezvous ارسال و دریافت را هم‌زمان هماهنگ می‌کند.', 'Channel(10) بافر با ظرفیت ۱۰ می‌سازد.', 'Channel(CONFLATED) مقدارهای میانی را دور می‌ریزد.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.channels.*

fun main() = runBlocking {
    val buffered = Channel<Int>(capacity = 2)
    buffered.send(1)
    buffered.send(2)
    buffered.close()
    println("buffered=" + buffered.toList())

    val conflated = Channel<Int>(Channel.CONFLATED)
    conflated.send(1)
    conflated.send(2)
    conflated.send(3)
    conflated.close()
    println("conflated=" + conflated.receive())
}`,
        String.raw`buffered=[1, 2]
conflated=3`,
        'بافر را فقط به اندازهٔ لازم انتخاب کنید؛ UNLIMITED می‌تواند در بار زیاد حافظه را پر کند.');

    add(449, 'Channel Operations', 'عملیات اصلی Channel شامل send، receive، trySend، tryReceive، close و پیمایش for است. همچنین channelFlow و produce برای ساخت channel به شکل ساختاریافته و ابزارهای fan-out و fan-in رایج‌اند.', 
        ['trySend و tryReceive بدون suspend شدن موفقیت یا شکست را برمی‌گردانند.', 'close(سبب) منبع را می‌بندد و منتظرها را آزاد می‌کند.', 'for (x in channel) تا بسته شدن channel ادامه می‌یابد.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.channels.*

fun main() = runBlocking {
    val channel = Channel<String>(capacity = 2)
    println(channel.trySend("a").isSuccess)
    println(channel.trySend("b").isSuccess)
    println(channel.tryReceive().getOrNull())
    println(channel.tryReceive().getOrNull())
    println(channel.tryReceive().getOrNull())
    channel.close()
    println(channel.isClosedForReceive)
}`,
        String.raw`true
true
a
b
null
true`,
        'در کد هم‌روندی از trySend زمانی استفاده کنید که نمی‌خواهید producer در اثر پر بودن صف معلق شود.');

    add(450, 'Shared Mutable State', 'وقتی چند coroutine به یک حالت مشترک تغییرپذیر دسترسی دارند، خطر race condition وجود دارد. حتی روی یک thread، جابه‌جایی بین coroutineها می‌تواند منجر به خواندن و نوشتن ناهماهنگ شود. راه‌حل‌ها شامل محدود کردن به یک actor، استفاده از Mutex یا ساختارهای thread-safe است.', 
        ['حالت مشترک بین coroutineها نیاز به هماهنگی دارد.', 'حتی عملیات به ظاهر اتمی مثل ++ در چند مرحله انجام می‌شود.', 'در صورت امکان، حالت را محلی نگه دارید یا از پیام‌رسانی استفاده کنید.'],
        String.raw`import kotlinx.coroutines.*

fun main() = runBlocking {
    var counter = 0
    val jobs = (1..100).map {
        launch(Dispatchers.Default) {
            repeat(1000) {
                counter++
            }
        }
    }
    jobs.joinAll()
    // The exact value may be less than 100000 without synchronization.
    println(counter > 0)
}`,
        String.raw`true`,
        'نتیجهٔ دقیق این برنامه بدون همگام‌سازی قابل پیش‌بینی نیست؛ برای مثال صحیح از Mutex یا AtomicInteger استفاده کنید.');

    add(451, 'Thread Safety', 'ایمنی thread یعنی داده و کد بتوانند هم‌زمان از چند thread بدون نتیجهٔ نادرست استفاده شوند. در کاتلین/JVM می‌توان از نوع‌های immutable، کلاس‌های thread-safe مثل ConcurrentHashMap، AtomicInteger و محدود کردن دسترسی به thread مشخص استفاده کرد.', 
        ['دادهٔ تغییرناپذیر به‌طور طبیعی thread-safe است.', 'AtomicInteger عملیات اتمی increment را فراهم می‌کند.', 'ConcurrentHashMap برای دسترسی هم‌زمان به map مناسب است.'],
        String.raw`import java.util.concurrent.atomic.AtomicInteger
import kotlinx.coroutines.*

fun main() = runBlocking {
    val counter = AtomicInteger(0)
    val jobs = (1..100).map {
        launch(Dispatchers.Default) {
            repeat(1000) {
                counter.incrementAndGet()
            }
        }
    }
    jobs.joinAll()
    println(counter.get())
}`,
        String.raw`100000`,
        'قبل از افزودن قفل، بررسی کنید آیا می‌توانید حالت مشترک را حذف یا تغییرناپذیر کنید.');

    add(452, 'Synchronization', 'همگام‌سازی یا synchronization با قفل‌ها و ابزارهای هماهنگی از دسترسی هم‌زمان به بخش بحرانی جلوگیری می‌کند. در کاتلین/JVM می‌توان از synchronized، ReentrantLock یا ابزارهای هم‌روندی کاتلین مانند Mutex استفاده کرد؛ استفادهٔ درست از قفل کلید جلوگیری از deadlock است.', 
        ['synchronized(lock) { ... } بخش بحرانی را روی مانیتور قفل می‌کند.', 'قفل باید فقط دور کد کوتاه و ضروری باشد.', 'قفل‌های تودرتو با ترتیب نامنظم می‌توانند deadlock بسازند.'],
        String.raw`import kotlinx.coroutines.*

fun main() = runBlocking {
    val lock = Any()
    var counter = 0
    val jobs = (1..50).map {
        launch(Dispatchers.Default) {
            repeat(200) {
                synchronized(lock) {
                    counter++
                }
            }
        }
    }
    jobs.joinAll()
    println(counter)
}`,
        String.raw`10000`,
        'داخل synchronized کار suspend انجام ندهید و بخش بحرانی را تا حد ممکن کوچک نگه دارید.');

    add(453, 'Mutex', 'Mutex در کاتلین یک قفل هم‌روندی مبتنی بر suspending است که با lock و unlock کار می‌کند و می‌تواند در کد coroutine بدون مسدود کردن thread منتظر بماند. for withLock نسخهٔ امن و کوتاه‌تری است که آزادسازی قفل را تضمین می‌کند.', 
        ['mutex.lock() قفل را می‌گیرد و در صورت اشغال بودن suspend می‌شود.', 'mutex.withLock { ... } قفل را در پایان آزاد می‌کند.', 'Mutex برای محافظت از بخش‌های بحرانی در coroutineها مناسب است.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.sync.*

fun main() = runBlocking {
    val mutex = Mutex()
    var counter = 0
    val jobs = (1..100).map {
        launch(Dispatchers.Default) {
            repeat(1000) {
                mutex.withLock {
                    counter++
                }
            }
        }
    }
    jobs.joinAll()
    println(counter)
}`,
        String.raw`100000`,
        'با withLock به‌جای lock/unlock دستی، آزاد شدن قفل در برابر استثنا و لغو تضمین می‌شود.');

    add(454, 'Select Expression', 'عبارت select به coroutine اجازه می‌دهد هم‌زمان چند عملیات suspending را دنبال کند و نتیجهٔ اولین عملیاتی که آماده می‌شود را انتخاب کند. این ابزار برای رقابت بین channelها، Deferredها و تایم‌اوت‌ها استفاده می‌شود.', 
        ['select با onReceive یا onAwait شاخه‌ها را تعریف می‌کند.', 'اولین شاخهٔ آماده اجرا می‌شود و بقیه لغو می‌شوند.', 'select خود یک تابع suspending است.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.channels.*
import kotlinx.coroutines.selects.*

fun main() = runBlocking {
    val fast = Channel<String>(capacity = 1)
    val slow = Channel<String>(capacity = 1)
    launch {
        delay(50)
        fast.send("fast")
    }
    launch {
        delay(200)
        slow.send("slow")
    }
    val result = select {
        fast.onReceive { it }
        slow.onReceive { it }
    }
    println(result)
}`,
        String.raw`fast`,
        'select را برای raceهای کنترل‌شده و هماهنگی رویدادها به کار ببرید؛ برای منطق ساده، async/await خواناتر است.');

    add(455, 'Coroutine Debugging', 'دیباگ coroutineها نیازمند دیدن نام coroutine، dispatcher و سلسله‌مراتب Jobهاست. کاتلین با افزودن -Dkotlinx.coroutines.debug نام coroutineها را در لاگ‌ها نشان می‌دهد و IntelliJ IDEA نیز ابزارهای coroutine debugger دارند.', 
        ['CoroutineName به شناسایی coroutine در لاگ کمک می‌کند.', 'سیستم property kotlinx.coroutines.debug نام‌ها را به thread name اضافه می‌کند.', 'در IntelliJ از Coroutine Debugger برای دیدن Jobها استفاده کنید.'],
        String.raw`import kotlinx.coroutines.*

fun main() = runBlocking(CoroutineName("main-root")) {
    launch(CoroutineName("worker-1")) {
        delay(50)
        println("worker finished")
    }
    println(coroutineContext[CoroutineName]?.name)
}`,
        String.raw`main-root
worker finished`,
        'در محیط توسعه نام‌گذاری coroutineها را جدی بگیرید؛ در production لاگ ساختاریافته بهتر از نام thread است.');

    add(456, 'Kotlin Flow', 'Flow یک جریان دادهٔ هم‌روندی و سرد در کاتلین است که چند مقدار را به‌صورت ترتیبی تولید و با یک API شبیه به توالی مصرف می‌کند. برخلاف Channel، Flow برای الگوی producer-consumer با ترتیب و ترکیب‌پذیری بالا طراحی شده است.', 
        ['Flow فقط داخل coroutine قابل جمع‌آوری است.', 'عملیات میانی مثل map و filter تنبل هستند.', 'flow { emit(...) } با تابع سازنده ساخته می‌شود.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun numbers(): Flow<Int> = flow {
    for (i in 1..3) {
        delay(20)
        emit(i)
    }
}

fun main() = runBlocking {
    numbers().collect { println(it) }
}`,
        String.raw`1
2
3`,
        'Flowها برخلاف channel به‌طور پیش‌فرض سرد هستند و تا زمان collect اجرا نمی‌شوند.');

    add(457, 'Flow Basics', 'پایه‌ای‌ترین شکل Flow با builder و تابع flow ساخته می‌شود. داخل آن می‌توان از emit برای فرستادن مقدار و از توابع suspending مانند delay استفاده کرد. برای اجرا باید collect یا عملیات پایانی دیگری فراخوانی شود.', 
        ['flow { ... } یک Flow<T> برمی‌گرداند.', 'emit فقط داخل builder یا FlowCollector مجاز است.', 'collect هر مقدار را دریافت و پردازش می‌کند.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun main() = runBlocking {
    val source = flow {
        emit("first")
        delay(50)
        emit("second")
    }
    source.collect { value ->
        println("Got: $value")
    }
}`,
        String.raw`Got: first
Got: second`,
        'کد داخل flow باید با لغو سازگار باشد؛ از emit در حلقه‌های طولانی بدون بررسی لغو پرهیز نکنید.');

    add(458, 'Flow Builders', 'Flow با چند builder ساخته می‌شود: flow برای تولید دستی، flowOf برای مقادیر مشخص، emptyFlow برای جریان خالی، asFlow برای تبدیل مجموعه‌ها، channelFlow برای تلفیق با channel و callbackFlow برای پل زدن APIهای callbackی.', 
        ['flow { ... } انعطاف‌پذیرترین builder است.', 'flowOf(1, 2, 3) جریان آماده می‌سازد.', 'listOf(...).asFlow() مجموعه را به Flow تبدیل می‌کند.', 'callbackFlow برای listenerها و callbackهای خارجی مناسب است.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun main() = runBlocking {
    flowOf("a", "b").collect { println(it) }
    emptyFlow<Int>().collect { println("never") }
    listOf(10, 20, 30).asFlow().collect { println(it) }
    flow {
        emit(100)
    }.collect { println(it) }
}`,
        String.raw`a
b
10
20
30
100`,
        'وقتی منبع داده مجموعه یا دنبالهٔ آماده است از asFlow استفاده کنید؛ callbackFlow را برای رویدادهای غیرهمگام به کار ببرید.');
})();
