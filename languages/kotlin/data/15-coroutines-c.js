(function () {
    const add = kotlinGroup('Kotlin Coroutines and Asynchronous Programming');

    add(459, 'Flow Collection', 'جمع‌آوری یا collect عملیات پایانی اصلی Flow است که جریان را شروع می‌کند و هر مقدار را به بلوک جمع‌کننده می‌دهد. توابع پایانی دیگری مثل toList، first، single، reduce و fold نیز جریان را مصرف و یک نتیجه تولید می‌کنند.', 
        ['collect برای پردازش هر مقدار استفاده می‌شود.', 'toList همهٔ مقادیر را در یک لیست جمع می‌کند.', 'first و last فقط یک مقدار را برمی‌گردانند.', 'reduce و fold مقادیر را به یک نتیجه تبدیل می‌کنند.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun main() = runBlocking {
    val source = flowOf(1, 2, 3, 4)
    source.collect { print("$it ") }
    println()
    println(source.toList())
    println(source.first())
    println(source.last())
    println(source.reduce { acc, value -> acc + value })
    println(source.fold(10) { acc, value -> acc + value })
}`,
        String.raw`1 2 3 4 
[1, 2, 3, 4]
1
4
10
20`,
        'هر بار collect یا عملیات پایانی روی Flow سرد، جریان از ابتدا دوباره تولید می‌شود.');

    add(460, 'Flow Operators', 'Flow مجموعه‌ای غنی از عملگرها دارد که به دو دستهٔ میانی و پایانی تقسیم می‌شوند. عملگرهای میانی مثل map و filter یک Flow جدید برمی‌گردانند و تنبل هستند؛ عملگرهای پایانی مثل collect و toList جریان را اجرا و نتیجه تولید می‌کنند.', 
        ['عملگر میانی ورودی Flow می‌گیرد و Flow برمی‌گرداند.', 'عملگر پایانی جریان را مصرف می‌کند و مقدار یا Unit می‌دهد.', 'عملگرهای میانی تا فراخوانی عملگر پایانی اجرا نمی‌شوند.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun main() = runBlocking {
    val pipeline = flowOf(1, 2, 3, 4, 5)
        .filter { it > 2 }
        .map { it * 10 }
        .take(2)

    println("Pipeline is ready")
    val result = pipeline.toList()
    println(result)
}`,
        String.raw`Pipeline is ready
[30, 40]`,
        'برای خوانایی، زنجیرهٔ عملگرها را کوتاه نگه دارید و در صورت نیاز مراحل را با نام‌گذاری توضیح دهید.');

    add(461, 'Intermediate Flow Operators', 'عملگرهای میانی Flow مانند map، filter، transform، onEach، take، drop، distinctUntilChanged و flowOn جریان جدیدی می‌سازند و هیچ کاری تا زمان جمع‌آوری انجام نمی‌دهند. این تنبلی امکان ساخت pipelineهای کارا و قابل ترکیب را فراهم می‌کند.', 
        ['خروجی عملگر میانی همیشه یک Flow است.', 'عملیات روی هر مقدار فقط هنگام collect اجرا می‌شود.', 'می‌توان چند عملگر میانی را به‌صورت زنجیره‌ای ترکیب کرد.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun main() = runBlocking {
    val flow = (1..10).asFlow()
        .filter { it % 2 == 0 }
        .map { it * it }
        .take(3)

    println("Before collect")
    flow.collect { println(it) }
}`,
        String.raw`Before collect
4
16
36`,
        'اگر Flow را چند بار collect کنید، عملگرهای میانی هر بار از نو اجرا می‌شوند؛ برای اشتراک نتیجه از StateFlow/SharedFlow استفاده کنید.');

    add(462, 'Terminal Flow Operators', 'عملگرهای پایانی Flow جریان را مصرف می‌کنند و اجرای واقعی pipeline را آغاز می‌کنند. نمونه‌ها شامل collect، collectLatest، toList، toSet، first، single، last، count، reduce و fold هستند؛ بعضی suspending و بعضی نیز با launchIn اجرا می‌شوند.', 
        ['collect مهم‌ترین عملگر پایانی است.', 'firstOrNull و singleOrNull در نبود مقدار مناسب null می‌دهند.', 'collectLatest مقدار قبلی را با آمدن مقدار جدید لغو می‌کند.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun main() = runBlocking {
    val numbers = flowOf(5, 10, 15, 20)
    println(numbers.count())
    println(numbers.first())
    println(numbers.firstOrNull { it > 100 })
    println(numbers.sum())
    numbers.collectLatest { value ->
        delay(50)
        println("latest: $value")
    }
}`,
        String.raw`4
5
null
50
latest: 20`,
        'collectLatest وقتی مقدارهای جدید سریع می‌آیند مناسب است، اما بلوک جمع‌آوری باید نسبت به لغو ایمن باشد.');

    add(463, 'Transform Operator', 'عملگر transform انعطاف‌پذیرترین عملگر میانی Flow است: به‌جای یک مقدار خروجی، می‌تواند صفر، یک یا چند مقدار emit کند. این عملگر برای گسترش، حذف شرطی یا تبدیل پیچیدهٔ عناصر جریان مفید است.', 
        ['transform { ... } اختیار emit چندگانه می‌دهد.', 'emit داخل بلوک transform روی Flow خروجی اثر می‌گذارد.', 'برای فیلتر کردن کافی است emit نکنید.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun main() = runBlocking {
    val result = flowOf(1, 2, 3)
        .transform { value ->
            if (value % 2 == 0) {
                emit("even:$value")
            } else {
                emit("odd:$value")
                emit(-value)
            }
        }
        .toList()
    println(result)
}`,
        String.raw`[odd:1, -1, even:2, odd:3, -3]`,
        'transform را وقتی به چند مقدار خروجی یا حذف شرطی نیاز دارید به کار ببرید؛ در غیر این صورت map و filter خواناترند.');

    add(464, 'Filter Operator', 'عملگر filter فقط مقدارهایی را عبور می‌دهد که شرط داده‌شده برای آن‌ها true باشد. نسخه‌های filterNot، filterNotNull و filterIsInstance نیز برای حالات خاص وجود دارند و می‌توان چند فیلتر را پشت سر هم گذاشت.', 
        ['filter { condition } مقدارهای مطابق را نگه می‌دارد.', 'filterNot شرط را برعکس می‌کند.', 'filterNotNull مقدارهای null را حذف و نوع را غیرnull می‌کند.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun main() = runBlocking {
    val evens = (1..10).asFlow()
        .filter { it % 2 == 0 }
        .toList()
    println(evens)

    val words = flowOf("a", "", "kotlin", "", "flow")
        .filter { it.isNotBlank() }
        .toList()
    println(words)

    val nullable = flowOf<Int?>(1, null, 2, null, 3)
        .filterNotNull()
        .toList()
    println(nullable)
}`,
        String.raw`[2, 4, 6, 8, 10]
[a, kotlin, flow]
[1, 2, 3]`,
        'فیلترهای متعدد را تنها وقتی جدا کنید که هر کدام معنای مستقلی دارند؛ شرط‌های ساده را می‌توان در یک filter جمع کرد.');

    add(465, 'Map Operator', 'عملگر map هر مقدار Flow را به مقدار دیگری تبدیل می‌کند و همیشه یک خروجی برای هر ورودی تولید می‌کند. برای تبدیل‌هایی که ممکن است نتیجه‌ای نداشته باشند یا چند خروجی دارند، transform یا mapNotNull مناسب‌ترند.', 
        ['map { ... } نوع خروجی را می‌تواند تغییر دهد.', 'mapNotNull مقدار null را حذف می‌کند.', 'map تنبل است و هنگام collect اجرا می‌شود.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun main() = runBlocking {
    val names = flowOf("ali", "sara", "mina")
        .map { it.uppercase() }
        .toList()
    println(names)

    val values = flowOf("10", "abc", "20")
        .mapNotNull { it.toIntOrNull() }
        .toList()
    println(values)

    val labelled = (1..3).asFlow()
        .map { index -> "item-$index" }
        .toList()
    println(labelled)
}`,
        String.raw`[ALI, SARA, MINA]
[10, 20]
[item-1, item-2, item-3]`,
        'map را برای تبدیل یک‌به‌یک استفاده کنید؛ اگر نیاز به حذف یا تولید چند مقدار دارید transform را انتخاب کنید.');

    add(466, 'Flow Context', 'Flowها نسبت به زمینهٔ coroutine حساس‌اند: emit باید از همان زمینه‌ای انجام شود که flow builder در آن اجرا می‌شود و نمی‌توان با withContext داخل builder زمینه را عوض کرد. برای جابه‌جایی زمینهٔ upstream از flowOn استفاده می‌شود که فقط روی تولیدکننده اثر دارد.', 
        ['flowOn زمینهٔ اجرای کد بالادست را تغییر می‌دهد.', 'collector زمینهٔ خود را حفظ می‌کند.', 'تغییر زمینه با emit از زمینهٔ دیگر نقض invariant است.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun main() = runBlocking {
    flow {
        emit(1)
        emit(2)
        emit(3)
    }
        .flowOn(Dispatchers.Default)
        .map { it * 10 }
        .collect { println(it) }
}`,
        String.raw`10
20
30`,
        'برای جداسازی کار تولید داده از مصرف‌کننده، flowOn را روی upstream و نه collector قرار دهید.');

    add(467, 'Flow Cancellation', 'لغو Flow به‌صورت مشارکتی کار می‌کند: وقتی job جمع‌آوری لغو شود یا عملگر پایانی مثل take پایان یابد، تولیدکننده نیز متوقف می‌شود. توابع تعلیق مانند delay و emit خودشان لغو را بررسی می‌کنند، اما حلقه‌های محاسباتی سنگین باید ensureActive یا yield را صدا بزنند.', 
        ['لغو collector به upstream منتقل می‌شود.', 'take باعث لغو جریان پس از تعداد مشخصی مقدار می‌شود.', 'در حلقه‌های CPU-bound از ensureActive استفاده کنید.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun main() = runBlocking {
    val numbers = flow {
        repeat(10) { i ->
            delay(50)
            emit(i)
        }
    }
    numbers.take(3).collect { println(it) }
    println("collection cancelled")
}`,
        String.raw`0
1
2
collection cancelled`,
        'در flow builder از emit بعد از لغو خودداری کنید؛ emit در صورت لغو، CancellationException پرتاب می‌کند.');

    add(468, 'Flow Exception Handling', 'خطاهای Flow را می‌توان با try/catch دور collect یا با عملگر catch مدیریت کرد. عملگر catch فقط استثناهای upstream را می‌گیرد و می‌تواند مقدار جایگزین emit کند؛ onCompletion برای پاک‌سازی و retry برای تلاش دوباره استفاده می‌شود.', 
        ['catch { e -> ... } خطای بالادست را می‌گیرد.', 'emit در بلوک catch مجاز است.', 'onCompletion همیشه در پایان اجرا می‌شود.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun main() = runBlocking {
    flow {
        emit(1)
        throw IllegalStateException("failed")
    }
        .catch { e -> println("caught: " + e.message) }
        .onCompletion { println("completed") }
        .collect { println("value: $it") }
}`,
        String.raw`value: 1
caught: failed
completed`,
        'استثنای collector پایین‌دست را catch نمی‌گیرد؛ آن را با try/catch دور collect مدیریت کنید.');

    add(469, 'Buffering', 'به‌طور پیش‌فرض تولیدکننده و مصرف‌کنندهٔ Flow هم‌زمان اجرا می‌شوند و هر مقدار مستقیم تحویل می‌شود. عملگر buffer یک صف میانی می‌سازد تا تولیدکننده بتواند جلوتر از مصرف‌کننده کار کند و سرعت پردازش افزایش یابد.', 
        ['buffer() بافر با اندازهٔ پیش‌فرض می‌سازد.', 'buffer(capacity) ظرفیت را مشخص می‌کند.', 'buffer روی upstream اثر می‌گذارد و collector را جدا اجرا می‌کند.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun main() = runBlocking {
    val result = flowOf(1, 2, 3, 4)
        .onEach { delay(10) }
        .buffer(2)
        .map { it * 2 }
        .toList()
    println(result)
}`,
        String.raw`[2, 4, 6, 8]`,
        'بافر بیش از حد می‌تواند مصرف حافظه را بالا ببرد؛ ظرفیت را متناسب با نرخ تولید و مصرف انتخاب کنید.');

    add(470, 'Conflation', 'عملگر conflate مانند یک بافر با ظرفیت یک رفتار می‌کند و اگر مصرف‌کننده عقب بماند، مقدارهای میانی را حذف و فقط آخرین مقدار را نگه می‌دارد. این روش برای جریان‌هایی مناسب است که فقط به جدیدترین مقدار اهمیت می‌دهیم، مثل موقعیت یا وضعیت UI.', 
        ['conflate() آخرین مقدار را برای مصرف‌کننده نگه می‌دارد.', 'مقدارهای میانی ممکن است هرگز پردازش نشوند.', 'برای از دست نرفتن داده‌ها از buffer استفاده کنید، نه conflate.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun main() = runBlocking {
    val result = flowOf(1, 2, 3)
        .conflate()
        .map { it * 10 }
        .toList()
    println(result)
}`,
        String.raw`[30]`,
        'conflate را فقط زمانی به کار ببرید که حذف مقدارهای میانی قابل قبول است؛ برای رویدادهای حساس مثل پرداخت از آن استفاده نکنید.');

    add(471, 'StateFlow', 'StateFlow یک Flow داغ و همیشه دارای مقدار است که آخرین وضعیت را در ویژگی value نگه می‌دارد. جمع‌آورنده‌ها بلافاصله مقدار جاری را دریافت می‌کنند و سپس هر تغییر جدید را می‌بینند؛ StateFlow برای وضعیت UI ایده‌آل است.', 
        ['MutableStateFlow(initial) مقدار اولیه را تنظیم می‌کند.', 'value مقدار جاری را می‌خواند یا می‌نویسد.', 'update تغییر اتمی بر اساس مقدار قبلی انجام می‌دهد.', 'مقادیر تکراری برابر حذف می‌شوند.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun main() = runBlocking {
    val state = MutableStateFlow("idle")
    val history = mutableListOf<String>()
    val job = launch {
        state.collect { history.add(it) }
    }
    delay(50)
    state.value = "loading"
    delay(20)
    state.update { "ready" }
    delay(20)
    job.cancel()
    println(state.value)
    println(history)
}`,
        String.raw`ready
[idle, loading, ready]`,
        'StateFlow برای وضعیت مناسب است نه رویدادهای یک‌بارمصرف؛ برای رویدادها از SharedFlow یا Channel استفاده کنید.');

    add(472, 'SharedFlow', 'SharedFlow یک Flow داغ بدون مقدار جاری است که می‌تواند چند جمع‌آورنده را تغذیه کند و با replay تعدادی از مقدارهای قبلی را برای تازه‌واردها نگه دارد. از آن برای رویدادها، broadcast و جریان‌های مشترک استفاده می‌شود.', 
        ['MutableSharedFlow(replay = 0) بدون مقدار اولیه ساخته می‌شود.', 'emit مقدار جدید را منتشر می‌کند.', 'replay و extraBufferCapacity رفتار بافر را کنترل می‌کنند.', 'subscriberCount تعداد جمع‌آورنده‌های فعال را می‌دهد.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun main() = runBlocking {
    val shared = MutableSharedFlow<Int>(replay = 1)
    val received = mutableListOf<Int>()
    val job = launch {
        shared.collect { received.add(it) }
    }
    delay(20)
    shared.emit(1)
    delay(20)
    shared.emit(2)
    delay(20)
    job.cancel()
    println(received)
    println(shared.replayCache)
}`,
        String.raw`[1, 2]
[2]`,
        'برای رویدادهای یک‌بارمصرف، replay را صفر نگه دارید تا مقدار قدیمی به مشترک تازه تحمیل نشود.');

    add(473, 'Cold Flows', 'Flowهای سرد تا زمان جمع‌آوری اجرا نمی‌شوند و هر جمع‌آورنده نسخهٔ مستقل خود از جریان را دریافت می‌کند. flow builder، flowOf، asFlow و map/filter روی آن‌ها همه سرد هستند؛ این ویژگی isolation و اجرای مجدد را ممکن می‌سازد.', 
        ['تا collect فراخوانی نشود هیچ کدی اجرا نمی‌شود.', 'هر collect یک اجرای جداگانه دارد.', 'مقدارها برای هر جمع‌آورنده از ابتدا تولید می‌شوند.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun main() = runBlocking {
    var executions = 0
    val cold = flow {
        executions++
        emit("value-$executions")
    }
    println(cold.first())
    println(cold.first())
    println(cold.toList())
}`,
        String.raw`value-1
value-2
[value-3]`,
        'اگر تولید داده گران است و باید بین جمع‌آورنده‌ها به اشتراک گذاشته شود، جریان سرد را با shareIn/stateIn داغ کنید.');

    add(474, 'Hot Flows', 'Flowهای داغ مستقل از جمع‌آورنده‌ها وجود دارند و مقدارها را در زمان وقوع منتشر می‌کنند. StateFlow و SharedFlow نمونه‌های اصلی هستند و تابع shareIn یک Flow سرد را به جریان داغ متصل به scope تبدیل می‌کند.', 
        ['جریان داغ همیشه فعال است یا به scope متصل است.', 'جمع‌آورنده‌ای که دیرتر وصل شود مقدارهای قبلی را فقط با replay می‌بیند.', 'shareIn و stateIn برای اشتراک‌گذاری خروجی Cold Flow هستند.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun main() = runBlocking {
    val hot = MutableStateFlow(42)
    println(hot.value)
    hot.value = 43
    println(hot.value)
}`,
        String.raw`42
43`,
        'پیش از انتخاب جریان داغ، چرخهٔ عمر scope و مقداردهی اولیه یا replay آن را مشخص کنید.');

    add(475, 'Combining Flows', 'برای ترکیب چند Flow از combine یا zip استفاده می‌شود. combine با هر تغییر جدید در هر جریان، آخرین مقدار همهٔ جریان‌ها را ترکیب می‌کند؛ zip جفت مقدارهای متناظر را ترکیب می‌کند و با پایان کوتاه‌ترین جریان تمام می‌شود.', 
        ['combine برای وضعیت‌های مستقل و وابسته به آخرین مقدارها مناسب است.', 'zip زوج‌های متناظر را با حفظ ترتیب تولید می‌کند.', 'هر دو عملگر میانی هستند و Flow جدید می‌سازند.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun main() = runBlocking {
    val first = MutableStateFlow("A")
    val second = MutableStateFlow("1")
    val combined = mutableListOf<String>()
    val job = launch {
        combine(first, second) { a, b -> a + b }
            .collect { combined.add(it) }
    }
    delay(50)
    first.value = "B"
    delay(50)
    second.value = "2"
    delay(50)
    job.cancel()
    println(combined)
    println(flowOf(1, 2, 3).zip(flowOf("a", "b")) { n, s -> "$n$s" }.toList())
}`,
        String.raw`[A1, B1, B2]
[1a, 2b]`,
        'اگر ترکیب همهٔ جریان‌ها تا آماده بودن همه لازم است، combine مناسب است؛ برای تطبیق یک‌به‌یک از zip استفاده کنید.');

    add(476, 'Flattening Flows', 'وقتی هر مقدار یک Flow دیگر تولید می‌کند، برای صاف کردن جریان‌های تودرتو از flatMapConcat، flatMapMerge و flatMapLatest استفاده می‌شود. flatMapConcat به‌ترتیب اجرا می‌کند، flatMapMerge هم‌زمان و flatMapLatest جریان قبلی را با مقدار جدید لغو می‌کند.', 
        ['flatMapConcat ترتیب را حفظ می‌کند اما کندتر است.', 'flatMapMerge هم‌روندی بیشتری دارد و ترتیب تضمین نمی‌شود.', 'flatMapLatest فقط نتیجهٔ جدیدترین جریان را نگه می‌دارد.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun main() = runBlocking {
    val values = flowOf(1, 2, 3)
        .flatMapConcat { n ->
            flowOf("$n-a", "$n-b")
        }
        .toList()
    println(values)

    val merged = flowOf(1, 2)
        .flatMapMerge { n ->
            flowOf(n * 10, n * 100)
        }
        .toList()
        .sorted()
    println(merged)
}`,
        String.raw`[1-a, 1-b, 2-a, 2-b, 3-a, 3-b]
[10, 20, 100, 200]`,
        'در flatMapMerge ترتیب خروجی را تضمین نکنید؛ اگر ترتیب مهم است از flatMapConcat یا مرتب‌سازی بعدی استفاده کنید.');

    add(477, 'Testing Flows', 'برای تست Flow از کتابخانهٔ kotlinx-coroutines-test و تابع runTest استفاده می‌شود تا زمان و coroutineها به‌صورت کنترل‌شده اجرا شوند. می‌توان خروجی Flow را با toList جمع کرد و با assertEquals بررسی نمود؛ برای جریان‌های پیچیده‌تر کتابخانهٔ Turbine نیز رایج است.', 
        ['runTest زمان مجازی را برای delayها فراهم می‌کند.', 'toList یا first برای جمع‌آوری نتیجه در تست مناسب است.', 'برای StateFlow می‌توان مقدار value را مستقیماً بررسی کرد.'],
        String.raw`import kotlinx.coroutines.flow.*
import kotlinx.coroutines.test.runTest
import kotlin.test.Test
import kotlin.test.assertEquals

class FlowTest {
    @Test
    fun emitsExpectedValues() = runTest {
        val values = flowOf(1, 2, 3)
            .map { it * 10 }
            .onEach { delay(100) }
            .toList()
        assertEquals(listOf(10, 20, 30), values)
        println("Flow test passed")
    }
}`,
        String.raw`Flow test passed`,
        'در تست‌ها از delay واقعی و Thread.sleep پرهیز کنید؛ runTest زمان مجازی را سریع پیش می‌برد.');
})();
