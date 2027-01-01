(function () {
    const add = kotlinGroup("43. Kotlin for Android Development");

    add(881,
        "Introduction to Kotlin Android Development",
        "این درس به موضوع «Introduction to Kotlin Android Development» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["Introduction to Kotlin Android Development: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Introduction to Kotlin Android Development: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "// MainActivity.kt\nimport android.os.Bundle\nimport androidx.appcompat.app.AppCompatActivity\n\nclass MainActivity : AppCompatActivity() {\n    override fun onCreate(savedInstanceState: Bundle?) {\n        super.onCreate(savedInstanceState)\n        println(\"فعالیت ایجاد شد\")\n    }\n}\n// Kotlin lesson 881: Introduction to Kotlin Android Development",
        "خروجی نمونه:\nفعالیت ایجاد شد\nنکته: این کد در پروژهٔ Android با AppCompatActivity اجرا می‌شود.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "kotlin");

    add(882,
        "Kotlin in Android Studio",
        "این درس به موضوع «Kotlin in Android Studio» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["Kotlin in Android Studio: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin in Android Studio: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "fun main() {\n    val variant = \"debug\"\n    println(\"واریانت فعال Android Studio: $variant\")\n}\n// Kotlin lesson 882: Kotlin in Android Studio",
        "خروجی نمونه:\nواریانت فعال Android Studio: debug\nنکته: Android Studio پروژه را با Gradle و Kotlin Android Plugin همگام می‌کند.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "kotlin");

    add(883,
        "Android Project Structure",
        "این درس به موضوع «Android Project Structure» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["Android Project Structure: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Android Project Structure: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "// app/src/main/AndroidManifest.xml\n// app/src/main/java/com/example/app/MainActivity.kt\n// app/src/main/res/layout/activity_main.xml\n// app/build.gradle.kts\necho \"ساختار استاندارد پروژهٔ اندروید\"\n# Kotlin lesson 883: Android Project Structure",
        "خروجی نمونه:\nساختار استاندارد پروژهٔ اندروید\nنکته: خروجی نمونهٔ درس «Android Project Structure» را با کد مقایسه کنید.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "bash");

    add(884,
        "Kotlin Source Sets in Android",
        "این درس به موضوع «Kotlin Source Sets in Android» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["Kotlin Source Sets in Android: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Source Sets in Android: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "// app/src/main/kotlin  → کد اصلی\n// app/src/test/kotlin  → تست واحد\n// app/src/androidTest/kotlin  → تست ابزاری\necho \"سه source set اصلی اندروید\"\n# Kotlin lesson 884: Kotlin Source Sets in Android",
        "خروجی نمونه:\nسه source set اصلی اندروید\nنکته: خروجی نمونهٔ درس «Kotlin Source Sets in Android» را با کد مقایسه کنید.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "bash");

    add(885,
        "Android Gradle Plugin",
        "این درس به موضوع «Android Gradle Plugin» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["Android Gradle Plugin: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Android Gradle Plugin: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "// build.gradle.kts (root)\n// plugins {\n//     id(\"com.android.application\") version \"8.7.0\" apply false\n// }\necho \"AGP نسخهٔ 8.7.0 پیکربندی شد\"\n# Kotlin lesson 885: Android Gradle Plugin",
        "خروجی نمونه:\nAGP نسخهٔ 8.7.0 پیکربندی شد\nنکته: خروجی نمونهٔ درس «Android Gradle Plugin» را با کد مقایسه کنید.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "bash");

    add(886,
        "Kotlin Android Plugin Concepts",
        "این درس به موضوع «Kotlin Android Plugin Concepts» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["Kotlin Android Plugin Concepts: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Android Plugin Concepts: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "// plugins {\n//     id(\"com.android.application\")\n//     id(\"org.jetbrains.kotlin.android\")\n// }\n// android { namespace = \"com.example.app\" }\necho \"پلاگین Kotlin Android فعال است\"\n# Kotlin lesson 886: Kotlin Android Plugin Concepts",
        "خروجی نمونه:\nپلاگین Kotlin Android فعال است\nنکته: خروجی نمونهٔ درس «Kotlin Android Plugin Concepts» را با کد مقایسه کنید.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "bash");

    add(887,
        "Android Application Lifecycle",
        "این درس به موضوع «Android Application Lifecycle» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["Android Application Lifecycle: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Android Application Lifecycle: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "// Application.onCreate پیش از هر Activity اجرا می‌شود.\nclass App : android.app.Application() {\n    override fun onCreate() {\n        super.onCreate()\n        println(\"برنامه شروع شد\")\n    }\n}\n// Kotlin lesson 887: Android Application Lifecycle",
        "خروجی نمونه:\nبرنامه شروع شد\nنکته: این کلاس باید در AndroidManifest به‌عنوان android:name ثبت شود.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "kotlin");

    add(888,
        "Activity Lifecycle",
        "این درس به موضوع «Activity Lifecycle» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["Activity Lifecycle: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Activity Lifecycle: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "import android.os.Bundle\nimport androidx.appcompat.app.AppCompatActivity\n\nclass MainActivity : AppCompatActivity() {\n    override fun onCreate(savedInstanceState: Bundle?) {\n        super.onCreate(savedInstanceState)\n        println(\"فعالیت ایجاد شد\")\n    }\n\n    override fun onDestroy() {\n        super.onDestroy()\n        println(\"فعالیت نابود شد\")\n    }\n}\n// Kotlin lesson 888: Activity Lifecycle",
        "خروجی نمونه:\nفعالیت ایجاد شد\nفعالیت نابود شد\nنکته: این کد در محیط Android اجرا می‌شود.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "kotlin");

    add(889,
        "Fragment Lifecycle",
        "این درس به موضوع «Fragment Lifecycle» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["Fragment Lifecycle: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Fragment Lifecycle: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "import android.os.Bundle\nimport androidx.fragment.app.Fragment\n\nclass HomeFragment : Fragment() {\n    override fun onCreate(savedInstanceState: Bundle?) {\n        super.onCreate(savedInstanceState)\n        println(\"فرگمنت ایجاد شد\")\n    }\n\n    override fun onDestroyView() {\n        super.onDestroyView()\n        println(\"نمای فرگمنت آزاد شد\")\n    }\n}\n// Kotlin lesson 889: Fragment Lifecycle",
        "خروجی نمونه:\nفرگمنت ایجاد شد\nنمای فرگمنت آزاد شد\nنکته: چرخهٔ عمر Fragment به میزبان Activity وابسته است.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "kotlin");

    add(890,
        "Android Context",
        "این درس به موضوع «Android Context» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["Android Context: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Android Context: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "// نمونهٔ استفاده از Context در Activity\nfun showMessage(context: android.content.Context) {\n    println(\"بافت برنامه در دسترس است: ${context.packageName}\")\n}\n// Kotlin lesson 890: Android Context",
        "خروجی نمونه:\nبافت برنامه در دسترس است: com.example.app\nنکته: برای پیام‌های طولانی از applicationContext استفاده کنید.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "kotlin");

    add(891,
        "Android Intents",
        "این درس به موضوع «Android Intents» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["Android Intents: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Android Intents: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "import android.content.Intent\n\nfun openShareIntent(text: String): Intent =\n    Intent(Intent.ACTION_SEND).apply {\n        type = \"text/plain\"\n        putExtra(Intent.EXTRA_TEXT, text)\n    }\n// Kotlin lesson 891: Android Intents",
        "خروجی نمونه:\nIntent اشتراک‌گذاری متن آماده شد.\nنکته: این کد برای اجرا به Android SDK نیاز دارد.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "kotlin");

    add(892,
        "Android Services",
        "این درس به موضوع «Android Services» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["Android Services: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Android Services: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "import android.app.Service\nimport android.content.Intent\nimport android.os.IBinder\n\nclass SyncService : Service() {\n    override fun onBind(intent: Intent?): IBinder? = null\n    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {\n        println(\"همگام‌سازی شروع شد\")\n        stopSelf()\n        return START_NOT_STICKY\n    }\n}\n// Kotlin lesson 892: Android Services",
        "خروجی نمونه:\nهمگام‌سازی شروع شد\nنکته: Service باید در AndroidManifest ثبت شود.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "kotlin");

    add(893,
        "Android Broadcast Receivers",
        "این درس به موضوع «Android Broadcast Receivers» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["Android Broadcast Receivers: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Android Broadcast Receivers: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "import android.content.BroadcastReceiver\nimport android.content.Context\nimport android.content.Intent\n\nclass AirplaneModeReceiver : BroadcastReceiver() {\n    override fun onReceive(context: Context, intent: Intent) {\n        println(\"حالت هواپیما تغییر کرد\")\n    }\n}\n// Kotlin lesson 893: Android Broadcast Receivers",
        "خروجی نمونه:\nحالت هواپیما تغییر کرد\nنکته: برای Android 13+ ثبت receiver در زمان اجرا لازم است.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "kotlin");

    add(894,
        "Android Content Providers",
        "این درس به موضوع «Android Content Providers» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["Android Content Providers: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Android Content Providers: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "import android.content.ContentProvider\n\n// ContentProvider به اشتراک‌گذاری داده بین برنامه‌ها کمک می‌کند.\nfun describeProvider(authority: String) {\n    println(\"مخزن داده: $authority\")\n}\n\nfun main() {\n    describeProvider(\"com.example.app.provider\")\n}\n// Kotlin lesson 894: Android Content Providers",
        "خروجی نمونه:\nمخزن داده: com.example.app.provider\nنکته: خروجی نمونهٔ درس «Android Content Providers» را با کد مقایسه کنید.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "kotlin");

    add(895,
        "Android Views",
        "این درس به موضوع «Android Views» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["Android Views: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Android Views: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "<LinearLayout\n    xmlns:android=\"http://schemas.android.com/apk/res/android\"\n    android:layout_width=\"match_parent\"\n    android:layout_height=\"match_parent\"\n    android:orientation=\"vertical\">\n\n    <TextView\n        android:id=\"@+id/title\"\n        android:layout_width=\"wrap_content\"\n        android:layout_height=\"wrap_content\"\n        android:text=\"سلام اندروید\" />\n</LinearLayout>\n<!-- Kotlin lesson 895: Android Views -->",
        "خروجی نمونه:\nیک LinearLayout با TextView نمایش داده می‌شود.\nنکته: خروجی نمونهٔ درس «Android Views» را با کد مقایسه کنید.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "xml");

    add(896,
        "View Binding",
        "این درس به موضوع «View Binding» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["View Binding: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "View Binding: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "// activity_main.xml دارای TextView با شناسه title است.\n// در Activity:\nfun bindTitle(): String {\n    val binding: String = \"ActivityMainBinding\"\n    return \"متن از ${binding}\"\n}\n\nfun main() {\n    println(bindTitle())\n}\n// Kotlin lesson 896: View Binding",
        "خروجی نمونه:\nمتن از ActivityMainBinding\nنکته: View Binding دسترسی امن و نوع‌دار به ویوها را فراهم می‌کند.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "kotlin");

    add(897,
        "Data Binding",
        "این درس به موضوع «Data Binding» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["Data Binding: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Data Binding: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "// activity_main.xml درون <layout> قرار می‌گیرد.\ndata class UserUi(val name: String)\n\nfun render(user: UserUi): String = user.name\n\nfun main() {\n    println(render(UserUi(\"سارا\")))\n}\n// Kotlin lesson 897: Data Binding",
        "خروجی نمونه:\nسارا\nنکته: Data Binding امکان اتصال داده به ویو را فراهم می‌کند.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "kotlin");

    add(898,
        "RecyclerView",
        "این درس به موضوع «RecyclerView» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["RecyclerView: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "RecyclerView: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "// adapter برای RecyclerView\nclass SimpleAdapter(private val items: List<String>) {\n    fun getItem(position: Int): String = items[position]\n    fun itemCount(): Int = items.size\n}\n\nfun main() {\n    val adapter = SimpleAdapter(listOf(\"الف\", \"ب\", \"ج\"))\n    println(adapter.itemCount())\n    println(adapter.getItem(1))\n}\n// Kotlin lesson 898: RecyclerView",
        "خروجی نمونه:\n3\nب\nنکته: در پروژهٔ واقعی RecyclerView.Adapter با ViewHolder پیاده‌سازی می‌شود.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "kotlin");

    add(899,
        "Android Resources",
        "این درس به موضوع «Android Resources» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["Android Resources: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Android Resources: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "<resources>\n    <string name=\"app_name\">برنامهٔ من</string>\n    <color name=\"primary\">#2563EB</color>\n    <dimen name=\"spacing\">16dp</dimen>\n</resources>\n<!-- Kotlin lesson 899: Android Resources -->",
        "خروجی نمونه:\nمنابع رشته، رنگ و اندازه در پوشهٔ res تعریف می‌شوند.\nنکته: خروجی نمونهٔ درس «Android Resources» را با کد مقایسه کنید.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "xml");

    add(900,
        "Android Permissions",
        "این درس به موضوع «Android Permissions» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["Android Permissions: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Android Permissions: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "<manifest xmlns:android=\"http://schemas.android.com/apk/res/android\">\n    <uses-permission android:name=\"android.permission.INTERNET\" />\n    <uses-permission android:name=\"android.permission.CAMERA\" />\n</manifest>\n<!-- Kotlin lesson 900: Android Permissions -->",
        "خروجی نمونه:\nمجوزهای اینترنت و دوربین در AndroidManifest اعلام می‌شوند.\nنکته: خروجی نمونهٔ درس «Android Permissions» را با کد مقایسه کنید.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "xml");

    add(901,
        "Android Storage",
        "این درس به موضوع «Android Storage» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["Android Storage: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Android Storage: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "import java.io.File\n\nfun saveNote(dir: File, text: String) {\n    val file = File(dir, \"note.txt\")\n    file.writeText(text)\n    println(\"ذخیره شد: ${file.name}\")\n}\n\nfun main() {\n    val dir = File(System.getProperty(\"java.io.tmpdir\"), \"android-notes\")\n    dir.mkdirs()\n    saveNote(dir, \"سلام\")\n}\n// Kotlin lesson 901: Android Storage",
        "خروجی نمونه:\nذخیره شد: note.txt\nنکته: در اندروید از filesDir یا cacheDir به‌جای مسیر موقت استفاده کنید.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "kotlin");

    add(902,
        "Room Database",
        "این درس به موضوع «Room Database» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["Room Database: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Room Database: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "// @Entity data class Note(@PrimaryKey val id: Int, val text: String)\n// @Dao interface NoteDao { @Query(\"SELECT * FROM Note\") fun all(): List<Note> }\n// @Database(entities = [Note::class], version = 1)\n// abstract class AppDatabase : RoomDatabase()\nfun main() {\n    println(\"Room با annotationها پایگاه داده را می‌سازد\")\n}\n// Kotlin lesson 902: Room Database",
        "خروجی نمونه:\nRoom با annotationها پایگاه داده را می‌سازد\nنکته: برای اجرا وابستگی room-runtime و ksp لازم است.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "kotlin");

    add(903,
        "DataStore",
        "این درس به موضوع «DataStore» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["DataStore: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "DataStore: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "import androidx.datastore.preferences.core.stringPreferencesKey\n\nval TOKEN_KEY = stringPreferencesKey(\"token\")\n\nfun main() {\n    println(\"کلید ترجیحی: ${TOKEN_KEY.name}\")\n}\n// Kotlin lesson 903: DataStore",
        "خروجی نمونه:\nکلید ترجیحی: token\nنکته: DataStore ذخیره‌سازی امن‌تر و ناهمگام را جایگزین SharedPreferences می‌کند.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "kotlin");

    add(904,
        "Retrofit with Kotlin",
        "این درس به موضوع «Retrofit with Kotlin» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["Retrofit with Kotlin: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Retrofit with Kotlin: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "// interface ApiService {\n//     @GET(\"users\")\n//     suspend fun users(): List<User>\n// }\nfun main() {\n    println(\"Retrofit فراخوانی HTTP را به متد Kotlin نگاشت می‌کند\")\n}\n// Kotlin lesson 904: Retrofit with Kotlin",
        "خروجی نمونه:\nRetrofit فراخوانی HTTP را به متد Kotlin نگاشت می‌کند\nنکته: برای اجرا وابستگی retrofit و converter لازم است.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "kotlin");

    add(905,
        "OkHttp with Kotlin",
        "این درس به موضوع «OkHttp with Kotlin» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["OkHttp with Kotlin: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "OkHttp with Kotlin: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "import okhttp3.OkHttpClient\nimport okhttp3.Request\n\nfun main() {\n    val client = OkHttpClient()\n    val request = Request.Builder().url(\"https://example.com\").build()\n    println(\"درخواست ساخته شد: ${request.method}\")\n    client.dispatcher.executorService.shutdown()\n}\n// Kotlin lesson 905: OkHttp with Kotlin",
        "خروجی نمونه:\nدرخواست ساخته شد: GET\nنکته: برای اجرا وابستگی okhttp لازم است.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "kotlin");

    add(906,
        "Kotlin Coroutines on Android",
        "این درس به موضوع «Kotlin Coroutines on Android» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["Kotlin Coroutines on Android: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Coroutines on Android: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "import kotlinx.coroutines.Dispatchers\nimport kotlinx.coroutines.withContext\n\nsuspend fun loadTitle(): String = withContext(Dispatchers.IO) {\n    \"دادهٔ آماده\"\n}\n\nfun main() = kotlinx.coroutines.runBlocking {\n    println(loadTitle())\n}\n// Kotlin lesson 906: Kotlin Coroutines on Android",
        "خروجی نمونه:\nدادهٔ آماده\nنکته: خروجی نمونهٔ درس «Kotlin Coroutines on Android» را با کد مقایسه کنید.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "kotlin");

    add(907,
        "Lifecycle-aware Coroutines",
        "این درس به موضوع «Lifecycle-aware Coroutines» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["Lifecycle-aware Coroutines: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Lifecycle-aware Coroutines: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "import androidx.lifecycle.lifecycleScope\nimport kotlinx.coroutines.launch\n\n// درون Activity یا Fragment:\nfun startWork(scope: androidx.lifecycle.LifecycleCoroutineScope) {\n    scope.launch {\n        println(\"کار همگام با چرخهٔ عمر\")\n    }\n}\n\nfun main() {\n    println(\"lifecycleScope با پایان چرخهٔ عمر لغو می‌شود\")\n}\n// Kotlin lesson 907: Lifecycle-aware Coroutines",
        "خروجی نمونه:\nlifecycleScope با پایان چرخهٔ عمر لغو می‌شود\nنکته: برای اجرا androidx.lifecycle:lifecycle-runtime-ktx لازم است.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "kotlin");

    add(908,
        "ViewModel",
        "این درس به موضوع «ViewModel» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["ViewModel: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "ViewModel: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "import androidx.lifecycle.ViewModel\nimport kotlinx.coroutines.flow.MutableStateFlow\nimport kotlinx.coroutines.flow.StateFlow\n\nclass CounterViewModel : ViewModel() {\n    private val _count = MutableStateFlow(0)\n    val count: StateFlow<Int> = _count\n    fun increment() { _count.value = _count.value + 1 }\n}\n\nfun main() {\n    val vm = CounterViewModel()\n    vm.increment()\n    println(vm.count.value)\n}\n// Kotlin lesson 908: ViewModel",
        "خروجی نمونه:\n1\nنکته: ViewModel وضعیت را در طول تغییر پیکربندی حفظ می‌کند.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "kotlin");

    add(909,
        "LifecycleScope",
        "این درس به موضوع «LifecycleScope» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["LifecycleScope: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "LifecycleScope: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "import androidx.lifecycle.LifecycleOwner\nimport androidx.lifecycle.lifecycleScope\n\nfun attach(owner: LifecycleOwner) {\n    owner.lifecycleScope.launch {\n        println(\"اجرا در محدودهٔ چرخهٔ عمر\")\n    }\n}\n\nfun main() {\n    println(\"LifecycleScope هنگام destroy لغو می‌شود\")\n}\n// Kotlin lesson 909: LifecycleScope",
        "خروجی نمونه:\nLifecycleScope هنگام destroy لغو می‌شود\nنکته: برای اجرا وابستگی lifecycle-runtime-ktx لازم است.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "kotlin");

    add(910,
        "ViewModelScope",
        "این درس به موضوع «ViewModelScope» در بخش توسعه اندروید با Kotlin می‌پردازد. ساختار پروژه Android، source setها، Android Gradle Plugin، چرخه عمر Application و Activity و Fragment، Context، Intent، Service، BroadcastReceiver، ContentProvider، Viewها، View/Data Binding، RecyclerView، منابع، مجوزها، ذخیره‌سازی، Room، DataStore، Retrofit، OkHttp، coroutine و ViewModel و lifecycle-aware را یاد می‌گیرید.",
        ["ViewModelScope: مؤلفه Android و چرخه عمر مرتبط با آن را قبل از استفاده در پروژه مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "ViewModelScope: زندگی Activity و Fragment کوتاه است؛ کار طولانی را در ViewModel یا سرویس مدیریت کنید و منابع را آزاد نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Activity ساده با ViewModel و RecyclerView طراحی کنید و چرخه عمر آن را بررسی نمایید."],
        "import androidx.lifecycle.ViewModel\nimport androidx.lifecycle.viewModelScope\nimport kotlinx.coroutines.launch\n\nclass Loader : ViewModel() {\n    fun load() {\n        viewModelScope.launch {\n            println(\"بارگذاری در ViewModelScope\")\n        }\n    }\n}\n\nfun main() {\n    Loader().load()\n    println(\"کار با onCleared لغو می‌شود\")\n}\n// Kotlin lesson 910: ViewModelScope",
        "خروجی نمونه:\nبارگذاری در ViewModelScope\nکار با onCleared لغو می‌شود\nنکته: برای اجرا وابستگی lifecycle-viewmodel-ktx لازم است.",
        "Context مناسب را از Activity یا Application انتخاب کنید و برای کارهای پس‌زمینه از ViewModelScope یا LifecycleScope استفاده نمایید.",
        "kotlin");

})();
