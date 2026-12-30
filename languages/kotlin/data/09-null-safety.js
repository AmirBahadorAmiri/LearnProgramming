(function () {
    const add = kotlinGroup('Kotlin Null Safety');

    add(178, 'Kotlin Null Safety', 'Null safety یکی از ویژگی‌های اصلی کاتلین است که خطاهای مربوط به null را از زمان اجرا به زمان کامپایل منتقل می‌کند. در کاتلین نوع‌ها به‌طور پیش‌فرض غیرnullable هستند و برای اجازهٔ null باید آن را صریحاً علامت‌گذاری کرد.',
        ['نوع String نمی‌تواند null باشد، اما String? می‌تواند.', 'کامپایلر دسترسی مستقیم به اعضای مقدار nullable را بدون بررسی ممنوع می‌کند.', 'عملگرهای ?.، ?:، !! و as? ابزارهای اصلی کار با null هستند.'],
        String.raw`fun main() {
    val name: String = "Sara"
    val nickname: String? = null
    println(name.length)
    println(nickname?.length)
    println(nickname ?: "No nickname")
}`,
        String.raw`4
null
No nickname`,
        'Null safety فقط زمان کامپایل را ایمن می‌کند؛ استفادهٔ نادرست از !! می‌تواند همان خطای زمان اجرا را برگرداند.');

    add(179, 'Nullable Types', 'نوع nullable نوعی است که می‌تواند مقدار null را نیز بپذیرد و با افزودن ? به انتهای نوع نشان داده می‌شود. برای کار با مقدار nullable باید null را بررسی یا از عملگرهای امن استفاده کرد.',
        ['String? یعنی رشته یا null.', 'ویژگی‌ها و متدها روی nullable مستقیماً قابل دسترسی نیستند.', 'در امضای توابع، nullable بودن پارامتر و خروجی را شفاف نشان می‌دهد.'],
        String.raw`fun findUser(id: Int): String? {
    return if (id == 1) "Sara" else null
}

fun main() {
    val user = findUser(2)
    println(user)
    println(user?.length)
    println(user?.uppercase())
}`,
        String.raw`null
null
null`,
        'اگر تابعی ممکن است نتیجه نداشته باشد، خروجی nullable انتخاب طبیعی و صریحی است.');

    add(180, 'Non-Nullable Types', 'نوع غیرnullable نوعی است که هرگز null نمی‌پذیرد و پیش‌فرض همهٔ نوع‌ها در کاتلین است. کامپایلر تضمین می‌کند که چنین مقادیری همیشه مقدار معتبر دارند و نیازی به بررسی null ندارند.',
        ['String همیشه یک رشتهٔ معتبر است و نمی‌توان null به آن داد.', 'مقادیر غیرnullable را می‌توان بدون ?. استفاده کرد.', 'ورودی‌های غیرnullable قرارداد روشنی برای فراخواننده ایجاد می‌کنند.'],
        String.raw`fun greet(name: String): String {
    return "Hello, " + name
}

fun main() {
    val name = "Sara"
    println(greet(name))
    println(name.length)
}`,
        String.raw`Hello, Sara
4`,
        'تا حد امکان از نوع‌های غیرnullable استفاده کنید و null را فقط جایی مجاز بدانید که واقعاً معنا دارد.');

    add(181, 'Null Values', 'مقدار null نشان‌دهندهٔ نبود مقدار است و در کاتلین فقط به نوع‌های nullable قابل انتساب است. null با رشتهٔ خالی یا صفر یکی نیست و باید صریحاً مدیریت شود.',
        ['null فقط به String?، Int? و مانند آن‌ها نسبت داده می‌شود.', 'انتساب null به نوع غیرnullable خطای کامپایل است.', 'برای بررسی null از == null یا === null استفاده می‌شود.'],
        String.raw`fun main() {
    val empty: String = ""
    val nothing: String? = null
    println(empty.isEmpty())
    println(nothing == null)
    println(nothing?.length ?: -1)
}`,
        String.raw`true
true
-1`,
        'null و رشتهٔ خالی دو مفهوم متفاوت‌اند؛ در طراحی API بین آن‌ها تمایز بگذارید.');

    add(182, 'Null Checks', 'برای کار با مقدار nullable می‌توان به‌صورت صریح با if بررسی کرد که null است یا نه. پس از بررسی، smart cast نوع را غیرnullable می‌کند و می‌توان از اعضای آن استفاده کرد.',
        ['if (value != null) پس از آن value را غیرnullable می‌داند.', 'if (value == null) return برای برگشت زودهنگام مناسب است.', 'بررسی null روی متغیرهای محلی val بهتر عمل می‌کند.'],
        String.raw`fun printLength(value: String?) {
    if (value == null) {
        println("Missing value")
        return
    }
    println("Length: " + value.length)
}

fun main() {
    printLength("Kotlin")
    printLength(null)
}`,
        String.raw`Length: 6
Missing value`,
        'با برگشت زودهنگام پس از بررسی null، کد اصلی را در سطح کم‌عمق نگه دارید.');

    add(183, 'Safe Call Operator', 'عملگر فراخوانی امن ?. به شما اجازه می‌دهد روی مقدار nullable عضو یا متد را صدا بزنید. اگر مقدار null باشد، کل عبارت null برمی‌گرداند و خطایی رخ نمی‌دهد.',
        ['value?.length اگر value null باشد null می‌دهد.', 'می‌توان زنجیره‌ای از safe callها را ساخت.', 'نتیجهٔ safe call همیشه nullable است.'],
        String.raw`data class Address(val city: String?)
data class User(val address: Address?)

fun main() {
    val user = User(Address("Tehran"))
    val noAddress = User(null)
    println(user.address?.city)
    println(user.address?.city?.length)
    println(noAddress.address?.city)
}`,
        String.raw`Tehran
6
null`,
        'برای زنجیره‌های طولانی nullable، safe callها را با ?: مقدار پیش‌فرض ترکیب کنید.');

    add(184, 'Not-Null Assertion Operator', 'عملگر !! وقتی مطمئن هستید مقدار null نیست استفاده می‌شود و نتیجه را غیرnullable برمی‌گرداند. اگر مقدار واقعاً null باشد، NullPointerException پرتاب می‌شود.',
        ['value!! نتیجه را از نوع غیرnullable می‌دهد.', 'در صورت null بودن، خطای NullPointerException رخ می‌دهد.', 'در کد تولیدی تا حد امکان به‌جای آن از ?. و ?: استفاده کنید.'],
        String.raw`fun main() {
    val name: String? = "Kotlin"
    println(name!!.length)
    val missing: String? = null
    println(missing?.length ?: 0)
}`,
        String.raw`6
0`,
        '!! فقط جایی مناسب است که null بودن منطقاً غیرممکن باشد؛ در غیر این صورت ?. یا بررسی صریح انتخاب بهتری است.');

    add(185, 'Elvis Operator', 'عملگر Elvis با نوشتار ?: در صورت null بودن سمت چپ، مقدار سمت راست را برمی‌گرداند. این عملگر برای مقدار پیش‌فرض و کوتاه کردن بررسی null بسیار پرکاربرد است.',
        ['value ?: default اگر value null نباشد خودش و در غیر این صورت default را می‌دهد.', 'سمت راست فقط در صورت null بودن ارزیابی می‌شود.', 'می‌توان ?: را با return و throw ترکیب کرد.'],
        String.raw`fun main() {
    val nickname: String? = null
    val displayName = nickname ?: "Guest"
    println(displayName)
    val maybe: String? = "Sara"
    println(maybe?.length ?: 0)
    val fallback = maybe ?: throw IllegalStateException("Missing")
    println(fallback)
}`,
        String.raw`Guest
4
Sara`,
        'مقدار پیش‌فرض را طوری انتخاب کنید که از نظر معنایی با نبود مقدار هم‌خوانی داشته باشد.');

    add(186, 'Safe Cast Operator', 'عملگر as? تبدیل امن نوع است و در صورت عدم امکان تبدیل، null برمی‌گرداند. این عملگر از پرتاب ClassCastException جلوگیری می‌کند و برای پردازش داده‌های ناهمگن مناسب است.',
        ['value as? String در صورت موفقیت رشته و در غیر این صورت null می‌دهد.', 'نتیجهٔ as? با ?. و ?: به‌خوبی ترکیب می‌شود.', 'as? با نوع‌های nullable نیز قابل استفاده است.'],
        String.raw`fun main() {
    val data: List<Any> = listOf("text", 42, 3.14, true)
    for (item in data) {
        val number = item as? Number
        println(number ?: "not a number")
    }
}`,
        String.raw`not a number
42
3.14
not a number`,
        'در پردازش ورودی‌های عمومی مثل JSON یا Map، as? جای امن‌تری نسبت به as است.');

    add(187, 'Nullable Receivers', 'تابع‌های توسعه را می‌توان برای نوع nullable تعریف کرد؛ در این صورت تابع روی مقدار null نیز قابل فراخوانی است و داخل آن this ممکن است null باشد. این قابلیت برای توابع کمکی و زنجیره‌سازی مفید است.',
        ['امضای تابع روی String? تعریف می‌شود.', 'داخل تابع، this از نوع nullable است و باید بررسی یا امن استفاده شود.', 'nullable receiver در combo با ?. قابل استفاده است.'],
        String.raw`fun String?.orDefault(default: String = "N/A"): String = this ?: default

fun main() {
    val name: String? = null
    val real: String? = "Sara"
    println(name.orDefault())
    println(name.orDefault("Guest"))
    println(real?.orDefault())
}`,
        String.raw`N/A
Guest
Sara`,
        'nullable receiver را فقط وقتی به کار ببرید که رفتار روی null برای همهٔ خوانندگان روشن باشد.');

    add(188, 'Let Function', 'تابع let در کاتلین یک scope function است که شیء را به‌عنوان it در اختیار لامبدا قرار می‌دهد و نتیجهٔ لامبدا را برمی‌گرداند. با ?.let می‌توان بلوک کد را فقط وقتی مقدار null نیست اجرا کرد.',
        ['value?.let { ... } برای اجرای امن روی مقدار غیرnull استفاده می‌شود.', 'let برای تبدیل مقدار به نتیجهٔ دیگر یا محدود کردن دامنهٔ متغیر مفید است.', 'داخل let شیء با it یا نام دلخواه قابل دسترسی است.'],
        String.raw`fun main() {
    val name: String? = "Sara"
    val missing: String? = null
    name?.let {
        println("Name length: " + it.length)
    }
    missing?.let {
        println("This is not printed")
    }
    val length = name?.let { it.length } ?: 0
    println(length)
}`,
        String.raw`Name length: 4
4`,
        'let را با ?. برای مقادیر nullable به کار ببرید تا از بلوک‌های if تودرتو جلوگیری کنید.');

    add(189, 'Null Safety with Collections', 'لیست‌ها و مجموعه‌ها می‌توانند عناصر nullable داشته باشند یا خودشان nullable باشند. کاتلین توابعی مثل filterNotNull و mapNotNull برای حذف nullها و firstOrNull برای دسترسی امن دارد.',
        ['List<String?> عناصری دارد که بعضی ممکن است null باشند.', 'filterNotNull نوع نتیجه را List<String> می‌کند.', 'firstOrNull به‌جای first در صورت خالی بودن null برمی‌گرداند.'],
        String.raw`fun main() {
    val values: List<String?> = listOf("a", null, "bb", null, "ccc")
    val clean: List<String> = values.filterNotNull()
    println(clean)
    val lengths = values.mapNotNull { it?.length }
    println(lengths)
    println(clean.firstOrNull())
    println(emptyList<String>().firstOrNull())
    println(clean.firstOrNull { it.length > 2 })
}`,
        String.raw`[a, bb, ccc]
[1, 2, 3]
a
null
ccc`,
        'برای collections nullable همزمان از ?. و توابع امن استفاده کنید؛ مانند items?.filterNotNull().');

    add(190, 'Platform Types', 'وقتی کاتلین با کد جاوا تعامل می‌کند، نوع‌های جاوا بدون اطلاعات null به‌صورت platform type دیده می‌شوند؛ مانند String!. برای این نوع‌ها کامپایلر null safety را نه به‌طور کامل اعمال می‌کند.',
        ['platform type با ! نمایش داده می‌شود و کاتلین آن را هم nullable و هم غیرnullable می‌پذیرد.', 'این نوع‌ها از دیدگاه null safety خطرناک‌اند و باید مانند nullable رفتار کنید.', 'در مرزهای جاوا-کاتلین، null را صریح بررسی کنید.'],
        String.raw`fun printJavaString(value: String?) {
    // A Java method may return null even if it looks non-null in Kotlin.
    val result: String? = value
    println(result?.uppercase() ?: "EMPTY")
}

fun main() {
    printJavaString("hello")
    printJavaString(null)
}`,
        String.raw`HELLO
EMPTY`,
        'خروجی متدهای جاوا را در کاتلین به‌عنوان nullable در نظر بگیرید مگر اینکه مستندات خلاف آن را ثابت کند.');

    add(191, 'Null Safety Best Practices', 'برای نوشتن کد ایمن با null، تا حد امکان از نوع‌های غیرnullable استفاده کنید، مقدار پیش‌فرض معنادار تعیین کنید، از !! پرهیز نمایید و در مرزهای ورودی داده را اعتبارسنجی کنید.',
        ['برای نبود مقدار، nullable بودن را صریح در امضا بیان کنید.', 'combine ?.let، ?: و as? به‌جای زنجیرهٔ ifهای تودرتو.', 'در ورودی کاربر و پاسخ API، null و داده خالی را جداگانه بررسی کنید.'],
        String.raw`data class Profile(val name: String, val bio: String?)

fun formatProfile(profile: Profile?): String {
    val current = profile ?: return "No profile"
    val bio = current.bio?.trim()?.takeIf { it.isNotEmpty() } ?: "No bio"
    return current.name + ": " + bio
}

fun main() {
    println(formatProfile(Profile("Sara", "  Kotlin learner  ")))
    println(formatProfile(null))
}`,
        String.raw`Sara: Kotlin learner
No profile`,
        'null safety ابزار است، نه هدف؛ طراحی نوع‌ها به‌گونه‌ای که null معنای روشنی داشته باشد مهم‌تر است.');
})();
