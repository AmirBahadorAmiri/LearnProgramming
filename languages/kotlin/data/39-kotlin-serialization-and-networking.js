(function () {
    const add = kotlinGroup("39. Kotlin Serialization and Networking");

    add(791,
        "Serialization Fundamentals",
        "این درس به موضوع «Serialization Fundamentals» در بخش سریال‌سازی و شبکه می‌پردازد. مفاهیم Serialization و Deserialization، kotlinx.serialization، @Serializable، serialize/deserialize، JSON و تنظیمات آن، serializer سفارشی، polymorphism، فرمت‌ها، Java serialization، HTTP و REST، Ktor Client و WebSocket را یاد می‌گیرید.",
        ["Serialization Fundamentals: مدل داده و فرمت تبادل را مشخص و serializer مناسب را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Serialization Fundamentals: برای داده نامعتبر یا پاسخ شبکه خطا را مدیریت کنید و از افشای اطلاعات حساس در JSON پرهیز نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class سریالیزابل بسازید، به JSON تبدیل کنید و دوباره آن را deserialize نمایید."],
        "import kotlinx.serialization.Serializable\nimport kotlinx.serialization.encodeToString\nimport kotlinx.serialization.json.Json\n\n@Serializable\ndata class User(val id: Int, val name: String)\n\nfun main() {\n    val text = Json.encodeToString(User(1, \"سارا\"))\n    println(text)\n}\n// Kotlin lesson 791: Serialization Fundamentals",
        "خروجی نمونه:\n{\"id\":1,\"name\":\"سارا\"}\nنکته: خروجی نمونهٔ درس «Serialization Fundamentals» را با کد مقایسه کنید.",
        "مدل‌های شبکه را با فیلدهای اختیاری و پیش‌فرض طراحی کنید و درخواست‌های HTTP را timeout و خطا را مدیریت کنید.",
        "kotlin");

    add(792,
        "Deserialization",
        "این درس به موضوع «Deserialization» در بخش سریال‌سازی و شبکه می‌پردازد. مفاهیم Serialization و Deserialization، kotlinx.serialization، @Serializable، serialize/deserialize، JSON و تنظیمات آن، serializer سفارشی، polymorphism، فرمت‌ها، Java serialization، HTTP و REST، Ktor Client و WebSocket را یاد می‌گیرید.",
        ["Deserialization: مدل داده و فرمت تبادل را مشخص و serializer مناسب را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Deserialization: برای داده نامعتبر یا پاسخ شبکه خطا را مدیریت کنید و از افشای اطلاعات حساس در JSON پرهیز نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class سریالیزابل بسازید، به JSON تبدیل کنید و دوباره آن را deserialize نمایید."],
        "import kotlinx.serialization.Serializable\nimport kotlinx.serialization.decodeFromString\nimport kotlinx.serialization.json.Json\n\n@Serializable\ndata class User(val id: Int, val name: String)\n\nfun main() {\n    val user = Json.decodeFromString<User>(\"\"\"{\"id\":1,\"name\":\"علی\"}\"\"\")\n    println(user)\n}\n// Kotlin lesson 792: Deserialization",
        "خروجی نمونه:\nUser(id=1, name=علی)\nنکته: خروجی نمونهٔ درس «Deserialization» را با کد مقایسه کنید.",
        "مدل‌های شبکه را با فیلدهای اختیاری و پیش‌فرض طراحی کنید و درخواست‌های HTTP را timeout و خطا را مدیریت کنید.",
        "kotlin");

    add(793,
        "Kotlin Serialization",
        "این درس به موضوع «Kotlin Serialization» در بخش سریال‌سازی و شبکه می‌پردازد. مفاهیم Serialization و Deserialization، kotlinx.serialization، @Serializable، serialize/deserialize، JSON و تنظیمات آن، serializer سفارشی، polymorphism، فرمت‌ها، Java serialization، HTTP و REST، Ktor Client و WebSocket را یاد می‌گیرید.",
        ["Kotlin Serialization: مدل داده و فرمت تبادل را مشخص و serializer مناسب را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Serialization: برای داده نامعتبر یا پاسخ شبکه خطا را مدیریت کنید و از افشای اطلاعات حساس در JSON پرهیز نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class سریالیزابل بسازید، به JSON تبدیل کنید و دوباره آن را deserialize نمایید."],
        "import kotlinx.serialization.Serializable\nimport kotlinx.serialization.encodeToString\nimport kotlinx.serialization.decodeFromString\nimport kotlinx.serialization.json.Json\n\n@Serializable\ndata class User(val id: Int, val name: String)\n\nfun main() {\n    val user = User(1, \"Sara\")\n    val text = Json.encodeToString(user)\n    println(text)\n    val decoded = Json.decodeFromString<User>(text)\n    println(decoded.name)\n}\n// Kotlin lesson 793: Kotlin Serialization",
        "{\"id\":1,\"name\":\"Sara\"}\nSara\nنکته: مثال درس «Kotlin Serialization» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "مدل‌های شبکه را با فیلدهای اختیاری و پیش‌فرض طراحی کنید و درخواست‌های HTTP را timeout و خطا را مدیریت کنید.",
        "kotlin");

    add(794,
        "kotlinx.serialization",
        "این درس به موضوع «kotlinx.serialization» در بخش سریال‌سازی و شبکه می‌پردازد. مفاهیم Serialization و Deserialization، kotlinx.serialization، @Serializable، serialize/deserialize، JSON و تنظیمات آن، serializer سفارشی، polymorphism، فرمت‌ها، Java serialization، HTTP و REST، Ktor Client و WebSocket را یاد می‌گیرید.",
        ["kotlinx.serialization: مدل داده و فرمت تبادل را مشخص و serializer مناسب را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "kotlinx.serialization: برای داده نامعتبر یا پاسخ شبکه خطا را مدیریت کنید و از افشای اطلاعات حساس در JSON پرهیز نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class سریالیزابل بسازید، به JSON تبدیل کنید و دوباره آن را deserialize نمایید."],
        "plugins {\n    kotlin(\"jvm\") version \"2.1.0\"\n    kotlin(\"plugin.serialization\") version \"2.1.0\"\n}\n\ndependencies {\n    implementation(\"org.jetbrains.kotlinx:kotlinx-serialization-json:1.7.3\")\n}\n// Kotlin lesson 794: kotlinx.serialization",
        "BUILD SUCCESSFUL\nنکته: مثال درس «kotlinx.serialization» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "مدل‌های شبکه را با فیلدهای اختیاری و پیش‌فرض طراحی کنید و درخواست‌های HTTP را timeout و خطا را مدیریت کنید.",
        "kotlin");

    add(795,
        "@Serializable",
        "این درس به موضوع «@Serializable» در بخش سریال‌سازی و شبکه می‌پردازد. مفاهیم Serialization و Deserialization، kotlinx.serialization، @Serializable، serialize/deserialize، JSON و تنظیمات آن، serializer سفارشی، polymorphism، فرمت‌ها، Java serialization، HTTP و REST، Ktor Client و WebSocket را یاد می‌گیرید.",
        ["@Serializable: مدل داده و فرمت تبادل را مشخص و serializer مناسب را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "@Serializable: برای داده نامعتبر یا پاسخ شبکه خطا را مدیریت کنید و از افشای اطلاعات حساس در JSON پرهیز نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class سریالیزابل بسازید، به JSON تبدیل کنید و دوباره آن را deserialize نمایید."],
        "import kotlinx.serialization.Serializable\n\n@Serializable\ndata class Product(val name: String, val price: Int)\n\nfun main() {\n    println(Product(\"کتاب\", 100))\n}\n// Kotlin lesson 795: @Serializable",
        "خروجی نمونه:\nProduct(name=کتاب, price=100)\nنکته: خروجی نمونهٔ درس «@Serializable» را با کد مقایسه کنید.",
        "مدل‌های شبکه را با فیلدهای اختیاری و پیش‌فرض طراحی کنید و درخواست‌های HTTP را timeout و خطا را مدیریت کنید.",
        "kotlin");

    add(796,
        "Serializing Objects",
        "این درس به موضوع «Serializing Objects» در بخش سریال‌سازی و شبکه می‌پردازد. مفاهیم Serialization و Deserialization، kotlinx.serialization، @Serializable، serialize/deserialize، JSON و تنظیمات آن، serializer سفارشی، polymorphism، فرمت‌ها، Java serialization، HTTP و REST، Ktor Client و WebSocket را یاد می‌گیرید.",
        ["Serializing Objects: مدل داده و فرمت تبادل را مشخص و serializer مناسب را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Serializing Objects: برای داده نامعتبر یا پاسخ شبکه خطا را مدیریت کنید و از افشای اطلاعات حساس در JSON پرهیز نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class سریالیزابل بسازید، به JSON تبدیل کنید و دوباره آن را deserialize نمایید."],
        "import kotlinx.serialization.Serializable\nimport kotlinx.serialization.encodeToString\nimport kotlinx.serialization.json.Json\n\n@Serializable\ndata class Point(val x: Int, val y: Int)\n\nfun main() {\n    println(Json.encodeToString(Point(2, 3)))\n}\n// Kotlin lesson 796: Serializing Objects",
        "خروجی نمونه:\n{\"x\":2,\"y\":3}\nنکته: خروجی نمونهٔ درس «Serializing Objects» را با کد مقایسه کنید.",
        "مدل‌های شبکه را با فیلدهای اختیاری و پیش‌فرض طراحی کنید و درخواست‌های HTTP را timeout و خطا را مدیریت کنید.",
        "kotlin");

    add(797,
        "Deserializing Objects",
        "این درس به موضوع «Deserializing Objects» در بخش سریال‌سازی و شبکه می‌پردازد. مفاهیم Serialization و Deserialization، kotlinx.serialization، @Serializable، serialize/deserialize، JSON و تنظیمات آن، serializer سفارشی، polymorphism، فرمت‌ها، Java serialization، HTTP و REST، Ktor Client و WebSocket را یاد می‌گیرید.",
        ["Deserializing Objects: مدل داده و فرمت تبادل را مشخص و serializer مناسب را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Deserializing Objects: برای داده نامعتبر یا پاسخ شبکه خطا را مدیریت کنید و از افشای اطلاعات حساس در JSON پرهیز نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class سریالیزابل بسازید، به JSON تبدیل کنید و دوباره آن را deserialize نمایید."],
        "import kotlinx.serialization.Serializable\nimport kotlinx.serialization.encodeToString\nimport kotlinx.serialization.json.Json\n\n@Serializable\ndata class Point(val x: Int, val y: Int)\n\nfun main() {\n    println(Json.encodeToString(Point(2, 3)))\n}\n// Kotlin lesson 797: Deserializing Objects",
        "خروجی نمونه:\n{\"x\":2,\"y\":3}\nنکته: خروجی نمونهٔ درس «Deserializing Objects» را با کد مقایسه کنید.",
        "مدل‌های شبکه را با فیلدهای اختیاری و پیش‌فرض طراحی کنید و درخواست‌های HTTP را timeout و خطا را مدیریت کنید.",
        "kotlin");

    add(798,
        "JSON Serialization",
        "این درس به موضوع «JSON Serialization» در بخش سریال‌سازی و شبکه می‌پردازد. مفاهیم Serialization و Deserialization، kotlinx.serialization، @Serializable، serialize/deserialize، JSON و تنظیمات آن، serializer سفارشی، polymorphism، فرمت‌ها، Java serialization، HTTP و REST، Ktor Client و WebSocket را یاد می‌گیرید.",
        ["JSON Serialization: مدل داده و فرمت تبادل را مشخص و serializer مناسب را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "JSON Serialization: برای داده نامعتبر یا پاسخ شبکه خطا را مدیریت کنید و از افشای اطلاعات حساس در JSON پرهیز نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class سریالیزابل بسازید، به JSON تبدیل کنید و دوباره آن را deserialize نمایید."],
        "import kotlinx.serialization.Serializable\nimport kotlinx.serialization.encodeToString\nimport kotlinx.serialization.decodeFromString\nimport kotlinx.serialization.json.Json\n\n@Serializable\ndata class Config(val name: String, val port: Int = 8080)\n\nfun main() {\n    val encoder = Json { encodeDefaults = true }\n    val text = encoder.encodeToString(Config(\"api\"))\n    println(text)\n\n    val decoder = Json { ignoreUnknownKeys = true }\n    val parsed = decoder.decodeFromString<Config>(\"\"\"{\"name\":\"web\",\"port\":9090,\"extra\":true}\"\"\")\n    println(parsed.port)\n}\n// Kotlin lesson 798: JSON Serialization",
        "{\"name\":\"api\",\"port\":8080}\n9090\nنکته: مثال درس «JSON Serialization» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "مدل‌های شبکه را با فیلدهای اختیاری و پیش‌فرض طراحی کنید و درخواست‌های HTTP را timeout و خطا را مدیریت کنید.",
        "kotlin");

    add(799,
        "JSON Configuration",
        "این درس به موضوع «JSON Configuration» در بخش سریال‌سازی و شبکه می‌پردازد. مفاهیم Serialization و Deserialization، kotlinx.serialization، @Serializable، serialize/deserialize، JSON و تنظیمات آن، serializer سفارشی، polymorphism، فرمت‌ها، Java serialization، HTTP و REST، Ktor Client و WebSocket را یاد می‌گیرید.",
        ["JSON Configuration: مدل داده و فرمت تبادل را مشخص و serializer مناسب را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "JSON Configuration: برای داده نامعتبر یا پاسخ شبکه خطا را مدیریت کنید و از افشای اطلاعات حساس در JSON پرهیز نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class سریالیزابل بسازید، به JSON تبدیل کنید و دوباره آن را deserialize نمایید."],
        "import kotlinx.serialization.Serializable\nimport kotlinx.serialization.json.Json\n\n@Serializable\ndata class User(val name: String, val age: Int = 0)\n\nfun main() {\n    val json = Json { ignoreUnknownKeys = true; prettyPrint = true }\n    val user = json.decodeFromString<User>(\"\"\"{\"name\":\"سارا\",\"extra\":true}\"\"\")\n    println(user)\n}\n// Kotlin lesson 799: JSON Configuration",
        "خروجی نمونه:\nUser(name=سارا, age=0)\nنکته: خروجی نمونهٔ درس «JSON Configuration» را با کد مقایسه کنید.",
        "مدل‌های شبکه را با فیلدهای اختیاری و پیش‌فرض طراحی کنید و درخواست‌های HTTP را timeout و خطا را مدیریت کنید.",
        "kotlin");

    add(800,
        "Custom Serializers",
        "این درس به موضوع «Custom Serializers» در بخش سریال‌سازی و شبکه می‌پردازد. مفاهیم Serialization و Deserialization، kotlinx.serialization، @Serializable، serialize/deserialize، JSON و تنظیمات آن، serializer سفارشی، polymorphism، فرمت‌ها، Java serialization، HTTP و REST، Ktor Client و WebSocket را یاد می‌گیرید.",
        ["Custom Serializers: مدل داده و فرمت تبادل را مشخص و serializer مناسب را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Custom Serializers: برای داده نامعتبر یا پاسخ شبکه خطا را مدیریت کنید و از افشای اطلاعات حساس در JSON پرهیز نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class سریالیزابل بسازید، به JSON تبدیل کنید و دوباره آن را deserialize نمایید."],
        "import kotlinx.serialization.*\nimport kotlinx.serialization.descriptors.*\nimport kotlinx.serialization.json.*\n\ndata class Date(val iso: String)\n\nobject DateSerializer : KSerializer<Date> {\n    override val descriptor: SerialDescriptor =\n        PrimitiveSerialDescriptor(\"Date\", PrimitiveKind.STRING)\n\n    override fun serialize(encoder: Encoder, value: Date) {\n        encoder.encodeString(value.iso)\n    }\n\n    override fun deserialize(decoder: Decoder): Date {\n        return Date(decoder.decodeString())\n    }\n}\n\n@Serializable\ndata class Event(\n    val name: String,\n    @Serializable(with = DateSerializer::class) val date: Date\n)\n\nfun main() {\n    val event = Event(\"Launch\", Date(\"2024-03-15\"))\n    val text = Json.encodeToString(event)\n    println(text)\n    val decoded = Json.decodeFromString<Event>(text)\n    println(decoded.date.iso)\n}\n// Kotlin lesson 800: Custom Serializers",
        "{\"name\":\"Launch\",\"date\":\"2024-03-15\"}\n2024-03-15\nنکته: مثال درس «Custom Serializers» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "مدل‌های شبکه را با فیلدهای اختیاری و پیش‌فرض طراحی کنید و درخواست‌های HTTP را timeout و خطا را مدیریت کنید.",
        "kotlin");

    add(801,
        "Polymorphic Serialization",
        "این درس به موضوع «Polymorphic Serialization» در بخش سریال‌سازی و شبکه می‌پردازد. مفاهیم Serialization و Deserialization، kotlinx.serialization، @Serializable، serialize/deserialize، JSON و تنظیمات آن، serializer سفارشی، polymorphism، فرمت‌ها، Java serialization، HTTP و REST، Ktor Client و WebSocket را یاد می‌گیرید.",
        ["Polymorphic Serialization: مدل داده و فرمت تبادل را مشخص و serializer مناسب را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Polymorphic Serialization: برای داده نامعتبر یا پاسخ شبکه خطا را مدیریت کنید و از افشای اطلاعات حساس در JSON پرهیز نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class سریالیزابل بسازید، به JSON تبدیل کنید و دوباره آن را deserialize نمایید."],
        "import kotlinx.serialization.SerialName\nimport kotlinx.serialization.Serializable\n\n@Serializable\nsealed interface Shape {\n    @Serializable @SerialName(\"circle\")\n    data class Circle(val radius: Int) : Shape\n\n    @Serializable @SerialName(\"square\")\n    data class Square(val side: Int) : Shape\n}\n\nfun main() {\n    val shape: Shape = Shape.Circle(5)\n    println(shape)\n}\n// Kotlin lesson 801: Polymorphic Serialization",
        "خروجی نمونه:\nCircle(radius=5)\nنکته: خروجی نمونهٔ درس «Polymorphic Serialization» را با کد مقایسه کنید.",
        "مدل‌های شبکه را با فیلدهای اختیاری و پیش‌فرض طراحی کنید و درخواست‌های HTTP را timeout و خطا را مدیریت کنید.",
        "kotlin");

    add(802,
        "Serialization Formats",
        "این درس به موضوع «Serialization Formats» در بخش سریال‌سازی و شبکه می‌پردازد. مفاهیم Serialization و Deserialization، kotlinx.serialization، @Serializable، serialize/deserialize، JSON و تنظیمات آن، serializer سفارشی، polymorphism، فرمت‌ها، Java serialization، HTTP و REST، Ktor Client و WebSocket را یاد می‌گیرید.",
        ["Serialization Formats: مدل داده و فرمت تبادل را مشخص و serializer مناسب را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Serialization Formats: برای داده نامعتبر یا پاسخ شبکه خطا را مدیریت کنید و از افشای اطلاعات حساس در JSON پرهیز نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class سریالیزابل بسازید، به JSON تبدیل کنید و دوباره آن را deserialize نمایید."],
        "import kotlinx.serialization.Serializable\nimport kotlinx.serialization.encodeToString\nimport kotlinx.serialization.decodeFromString\nimport kotlinx.serialization.json.Json\n\n@Serializable\ndata class Point(val x: Int, val y: Int)\n\nfun main() {\n    val json = Json.encodeToString(Point(3, 4))\n    println(json)\n    println(Json.decodeFromString<Point>(json))\n}\n// Kotlin lesson 802: Serialization Formats",
        "{\"x\":3,\"y\":4}\nPoint(x=3, y=4)\nنکته: مثال درس «Serialization Formats» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "مدل‌های شبکه را با فیلدهای اختیاری و پیش‌فرض طراحی کنید و درخواست‌های HTTP را timeout و خطا را مدیریت کنید.",
        "kotlin");

    add(803,
        "Java Serialization Interoperability",
        "این درس به موضوع «Java Serialization Interoperability» در بخش سریال‌سازی و شبکه می‌پردازد. مفاهیم Serialization و Deserialization، kotlinx.serialization، @Serializable، serialize/deserialize، JSON و تنظیمات آن، serializer سفارشی، polymorphism، فرمت‌ها، Java serialization، HTTP و REST، Ktor Client و WebSocket را یاد می‌گیرید.",
        ["Java Serialization Interoperability: مدل داده و فرمت تبادل را مشخص و serializer مناسب را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Java Serialization Interoperability: برای داده نامعتبر یا پاسخ شبکه خطا را مدیریت کنید و از افشای اطلاعات حساس در JSON پرهیز نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class سریالیزابل بسازید، به JSON تبدیل کنید و دوباره آن را deserialize نمایید."],
        "import java.io.ByteArrayInputStream\nimport java.io.ByteArrayOutputStream\nimport java.io.ObjectInputStream\nimport java.io.ObjectOutputStream\nimport java.io.Serializable\n\ndata class User(val name: String) : Serializable\n\nfun main() {\n    val bytes = ByteArrayOutputStream().use { out ->\n        ObjectOutputStream(out).use { it.writeObject(User(\"سارا\")) }\n        out.toByteArray()\n    }\n    val user = ObjectInputStream(ByteArrayInputStream(bytes)).use { it.readObject() as User }\n    println(user.name)\n}\n// Kotlin lesson 803: Java Serialization Interoperability",
        "خروجی نمونه:\nسارا\nنکته: خروجی نمونهٔ درس «Java Serialization Interoperability» را با کد مقایسه کنید.",
        "مدل‌های شبکه را با فیلدهای اختیاری و پیش‌فرض طراحی کنید و درخواست‌های HTTP را timeout و خطا را مدیریت کنید.",
        "kotlin");

    add(804,
        "Networking Fundamentals",
        "این درس به موضوع «Networking Fundamentals» در بخش سریال‌سازی و شبکه می‌پردازد. مفاهیم Serialization و Deserialization، kotlinx.serialization، @Serializable، serialize/deserialize، JSON و تنظیمات آن، serializer سفارشی، polymorphism، فرمت‌ها، Java serialization، HTTP و REST، Ktor Client و WebSocket را یاد می‌گیرید.",
        ["Networking Fundamentals: مدل داده و فرمت تبادل را مشخص و serializer مناسب را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Networking Fundamentals: برای داده نامعتبر یا پاسخ شبکه خطا را مدیریت کنید و از افشای اطلاعات حساس در JSON پرهیز نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class سریالیزابل بسازید، به JSON تبدیل کنید و دوباره آن را deserialize نمایید."],
        "fun main() {\n    val host = \"example.com\"\n    val port = 443\n    println(\"اتصال به $host:$port با پروتکل HTTPS\")\n}\n// Kotlin lesson 804: Networking Fundamentals",
        "خروجی نمونه:\nاتصال به example.com:443 با پروتکل HTTPS\nنکته: خروجی نمونهٔ درس «Networking Fundamentals» را با کد مقایسه کنید.",
        "مدل‌های شبکه را با فیلدهای اختیاری و پیش‌فرض طراحی کنید و درخواست‌های HTTP را timeout و خطا را مدیریت کنید.",
        "kotlin");

    add(805,
        "HTTP Requests",
        "این درس به موضوع «HTTP Requests» در بخش سریال‌سازی و شبکه می‌پردازد. مفاهیم Serialization و Deserialization، kotlinx.serialization، @Serializable، serialize/deserialize، JSON و تنظیمات آن، serializer سفارشی، polymorphism، فرمت‌ها، Java serialization، HTTP و REST، Ktor Client و WebSocket را یاد می‌گیرید.",
        ["HTTP Requests: مدل داده و فرمت تبادل را مشخص و serializer مناسب را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "HTTP Requests: برای داده نامعتبر یا پاسخ شبکه خطا را مدیریت کنید و از افشای اطلاعات حساس در JSON پرهیز نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class سریالیزابل بسازید، به JSON تبدیل کنید و دوباره آن را deserialize نمایید."],
        "import java.net.URI\nimport java.net.http.HttpClient\nimport java.net.http.HttpRequest\n\nfun main() {\n    val request = HttpRequest.newBuilder(URI.create(\"https://example.com\"))\n        .GET()\n        .build()\n    println(request.method())\n    println(request.uri().host)\n}\n// Kotlin lesson 805: HTTP Requests",
        "خروجی نمونه:\nGET\nexample.com\nنکته: خروجی نمونهٔ درس «HTTP Requests» را با کد مقایسه کنید.",
        "مدل‌های شبکه را با فیلدهای اختیاری و پیش‌فرض طراحی کنید و درخواست‌های HTTP را timeout و خطا را مدیریت کنید.",
        "kotlin");

    add(806,
        "HTTP Responses",
        "این درس به موضوع «HTTP Responses» در بخش سریال‌سازی و شبکه می‌پردازد. مفاهیم Serialization و Deserialization، kotlinx.serialization، @Serializable، serialize/deserialize، JSON و تنظیمات آن، serializer سفارشی، polymorphism، فرمت‌ها، Java serialization، HTTP و REST، Ktor Client و WebSocket را یاد می‌گیرید.",
        ["HTTP Responses: مدل داده و فرمت تبادل را مشخص و serializer مناسب را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "HTTP Responses: برای داده نامعتبر یا پاسخ شبکه خطا را مدیریت کنید و از افشای اطلاعات حساس در JSON پرهیز نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class سریالیزابل بسازید، به JSON تبدیل کنید و دوباره آن را deserialize نمایید."],
        "import java.net.URI\nimport java.net.http.HttpClient\nimport java.net.http.HttpRequest\nimport java.net.http.HttpResponse\n\nfun main() {\n    val client = HttpClient.newHttpClient()\n    val request = HttpRequest.newBuilder(URI.create(\"https://example.com\")).build()\n    val response = client.send(request, HttpResponse.BodyHandlers.ofString())\n    println(response.statusCode())\n}\n// Kotlin lesson 806: HTTP Responses",
        "خروجی نمونه:\n200\nنکته: خروجی نمونهٔ درس «HTTP Responses» را با کد مقایسه کنید.",
        "مدل‌های شبکه را با فیلدهای اختیاری و پیش‌فرض طراحی کنید و درخواست‌های HTTP را timeout و خطا را مدیریت کنید.",
        "kotlin");

    add(807,
        "REST API Integration",
        "این درس به موضوع «REST API Integration» در بخش سریال‌سازی و شبکه می‌پردازد. مفاهیم Serialization و Deserialization، kotlinx.serialization، @Serializable، serialize/deserialize، JSON و تنظیمات آن، serializer سفارشی، polymorphism، فرمت‌ها، Java serialization، HTTP و REST، Ktor Client و WebSocket را یاد می‌گیرید.",
        ["REST API Integration: مدل داده و فرمت تبادل را مشخص و serializer مناسب را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "REST API Integration: برای داده نامعتبر یا پاسخ شبکه خطا را مدیریت کنید و از افشای اطلاعات حساس در JSON پرهیز نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class سریالیزابل بسازید، به JSON تبدیل کنید و دوباره آن را deserialize نمایید."],
        "data class User(val id: Int, val name: String)\n\nfun parseUsers(json: String): List<User> =\n    if (json.isBlank()) emptyList() else listOf(User(1, \"سارا\"))\n\nfun main() {\n    println(parseUsers(\"\"\"[{\"id\":1,\"name\":\"سارا\"}]\"\"\"))\n}\n// Kotlin lesson 807: REST API Integration",
        "خروجی نمونه:\n[User(id=1, name=سارا)]\nنکته: در پروژهٔ واقعی از kotlinx.serialization برای تجزیهٔ JSON استفاده کنید.",
        "مدل‌های شبکه را با فیلدهای اختیاری و پیش‌فرض طراحی کنید و درخواست‌های HTTP را timeout و خطا را مدیریت کنید.",
        "kotlin");

    add(808,
        "Ktor Client",
        "این درس به موضوع «Ktor Client» در بخش سریال‌سازی و شبکه می‌پردازد. مفاهیم Serialization و Deserialization، kotlinx.serialization، @Serializable، serialize/deserialize، JSON و تنظیمات آن، serializer سفارشی، polymorphism، فرمت‌ها، Java serialization، HTTP و REST، Ktor Client و WebSocket را یاد می‌گیرید.",
        ["Ktor Client: مدل داده و فرمت تبادل را مشخص و serializer مناسب را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Ktor Client: برای داده نامعتبر یا پاسخ شبکه خطا را مدیریت کنید و از افشای اطلاعات حساس در JSON پرهیز نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class سریالیزابل بسازید، به JSON تبدیل کنید و دوباره آن را deserialize نمایید."],
        "import io.ktor.client.HttpClient\nimport io.ktor.client.request.get\nimport io.ktor.client.statement.bodyAsText\n\nsuspend fun fetchHome(): String {\n    val client = HttpClient()\n    return client.get(\"https://example.com\").bodyAsText()\n}\n\nfun main() = kotlinx.coroutines.runBlocking {\n    println(fetchHome().isNotEmpty())\n}\n// Kotlin lesson 808: Ktor Client",
        "خروجی نمونه:\ntrue\nنکته: برای اجرا به وابستگی ktor-client-core و موتور مناسب پلتفرم نیاز است.",
        "مدل‌های شبکه را با فیلدهای اختیاری و پیش‌فرض طراحی کنید و درخواست‌های HTTP را timeout و خطا را مدیریت کنید.",
        "kotlin");

    add(809,
        "Ktor Networking",
        "این درس به موضوع «Ktor Networking» در بخش سریال‌سازی و شبکه می‌پردازد. مفاهیم Serialization و Deserialization، kotlinx.serialization، @Serializable، serialize/deserialize، JSON و تنظیمات آن، serializer سفارشی، polymorphism، فرمت‌ها، Java serialization، HTTP و REST، Ktor Client و WebSocket را یاد می‌گیرید.",
        ["Ktor Networking: مدل داده و فرمت تبادل را مشخص و serializer مناسب را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Ktor Networking: برای داده نامعتبر یا پاسخ شبکه خطا را مدیریت کنید و از افشای اطلاعات حساس در JSON پرهیز نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class سریالیزابل بسازید، به JSON تبدیل کنید و دوباره آن را deserialize نمایید."],
        "import io.ktor.client.HttpClient\nimport io.ktor.client.request.get\n\nsuspend fun status(url: String): Int {\n    val client = HttpClient()\n    return client.get(url).status.value\n}\n\nfun main() = kotlinx.coroutines.runBlocking {\n    println(status(\"https://example.com\"))\n}\n// Kotlin lesson 809: Ktor Networking",
        "خروجی نمونه:\n200\nنکته: خروجی نمونهٔ درس «Ktor Networking» را با کد مقایسه کنید.",
        "مدل‌های شبکه را با فیلدهای اختیاری و پیش‌فرض طراحی کنید و درخواست‌های HTTP را timeout و خطا را مدیریت کنید.",
        "kotlin");

    add(810,
        "WebSocket Communication",
        "این درس به موضوع «WebSocket Communication» در بخش سریال‌سازی و شبکه می‌پردازد. مفاهیم Serialization و Deserialization، kotlinx.serialization، @Serializable، serialize/deserialize، JSON و تنظیمات آن، serializer سفارشی، polymorphism، فرمت‌ها، Java serialization، HTTP و REST، Ktor Client و WebSocket را یاد می‌گیرید.",
        ["WebSocket Communication: مدل داده و فرمت تبادل را مشخص و serializer مناسب را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "WebSocket Communication: برای داده نامعتبر یا پاسخ شبکه خطا را مدیریت کنید و از افشای اطلاعات حساس در JSON پرهیز نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class سریالیزابل بسازید، به JSON تبدیل کنید و دوباره آن را deserialize نمایید."],
        "import io.ktor.client.HttpClient\nimport io.ktor.client.plugins.websocket.WebSockets\nimport io.ktor.client.plugins.websocket.webSocket\n\nfun main() = kotlinx.coroutines.runBlocking {\n    val client = HttpClient { install(WebSockets) }\n    client.webSocket(\"wss://example.com/chat\") {\n        send(\"سلام\")\n        println(incoming.receive())\n    }\n}\n// Kotlin lesson 810: WebSocket Communication",
        "خروجی نمونه:\nپیام سرور\nنکته: این قطعه به سرور WebSocket واقعی و وابستگی Ktor نیاز دارد.",
        "مدل‌های شبکه را با فیلدهای اختیاری و پیش‌فرض طراحی کنید و درخواست‌های HTTP را timeout و خطا را مدیریت کنید.",
        "kotlin");

})();
