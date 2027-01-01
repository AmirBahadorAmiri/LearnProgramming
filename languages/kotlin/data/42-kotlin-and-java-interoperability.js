(function () {
    const add = kotlinGroup("42. Kotlin and Java Interoperability");

    add(861,
        "Introduction to Java Interoperability",
        "این درس به موضوع «Introduction to Java Interoperability» در بخش تعامل Kotlin و Java می‌پردازد. فراخوانی Java از Kotlin و Kotlin از Java، کلاس‌ها و اینترفیس‌ها و متدها و propertyها، platform typeها، nullability، جنریک‌ها، SAM conversion، اعضای static و companion، توابع سطح بالا، annotationهای @Jvm*، مجموعه‌ها و مهاجرت تدریجی را یاد می‌گیرید.",
        ["Introduction to Java Interoperability: مرز میان کد Kotlin و Java و نوع nullable در آن مرز را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Introduction to Java Interoperability: platform typeها می‌توانند null باشند و کاتلین شما را از همه خطرها محافظت نمی‌کند؛ در مرز Java بررسی null انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس Kotlin با @JvmStatic و @JvmOverloads بسازید و آن را از Java فراخوانی کنید."],
        "fun main() {\n    val list = java.util.ArrayList<String>()\n    list.add(\"Kotlin\")\n    list.add(\"Java\")\n    println(\"اندازه: ${list.size}\")\n    println(list.joinToString(\" و \"))\n}\n// Kotlin lesson 861: Introduction to Java Interoperability",
        "خروجی نمونه:\nاندازه: 2\nKotlin و Java\nنکته: خروجی نمونهٔ درس «Introduction to Java Interoperability» را با کد مقایسه کنید.",
        "در کد جدید Kotlin بنویسید و برای سازگاری با Java از annotationها و نام‌گذاری روشن استفاده کنید.",
        "kotlin");

    add(862,
        "Calling Java from Kotlin",
        "این درس به موضوع «Calling Java from Kotlin» در بخش تعامل Kotlin و Java می‌پردازد. فراخوانی Java از Kotlin و Kotlin از Java، کلاس‌ها و اینترفیس‌ها و متدها و propertyها، platform typeها، nullability، جنریک‌ها، SAM conversion، اعضای static و companion، توابع سطح بالا، annotationهای @Jvm*، مجموعه‌ها و مهاجرت تدریجی را یاد می‌گیرید.",
        ["Calling Java from Kotlin: مرز میان کد Kotlin و Java و نوع nullable در آن مرز را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Calling Java from Kotlin: platform typeها می‌توانند null باشند و کاتلین شما را از همه خطرها محافظت نمی‌کند؛ در مرز Java بررسی null انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس Kotlin با @JvmStatic و @JvmOverloads بسازید و آن را از Java فراخوانی کنید."],
        "import java.time.LocalDate\nimport java.util.StringJoiner\n\nfun main() {\n    val date = LocalDate.of(2024, 5, 1)\n    println(date.plusDays(10))\n\n    val joiner = StringJoiner(\", \", \"[\", \"]\")\n    joiner.add(\"Kotlin\").add(\"Java\")\n    println(joiner.toString())\n}\n// Kotlin lesson 862: Calling Java from Kotlin",
        "2024-05-11\n[Kotlin, Java]\nنکته: مثال درس «Calling Java from Kotlin» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "در کد جدید Kotlin بنویسید و برای سازگاری با Java از annotationها و نام‌گذاری روشن استفاده کنید.",
        "kotlin");

    add(863,
        "Calling Kotlin from Java",
        "این درس به موضوع «Calling Kotlin from Java» در بخش تعامل Kotlin و Java می‌پردازد. فراخوانی Java از Kotlin و Kotlin از Java، کلاس‌ها و اینترفیس‌ها و متدها و propertyها، platform typeها، nullability، جنریک‌ها، SAM conversion، اعضای static و companion، توابع سطح بالا، annotationهای @Jvm*، مجموعه‌ها و مهاجرت تدریجی را یاد می‌گیرید.",
        ["Calling Kotlin from Java: مرز میان کد Kotlin و Java و نوع nullable در آن مرز را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Calling Kotlin from Java: platform typeها می‌توانند null باشند و کاتلین شما را از همه خطرها محافظت نمی‌کند؛ در مرز Java بررسی null انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس Kotlin با @JvmStatic و @JvmOverloads بسازید و آن را از Java فراخوانی کنید."],
        "@file:JvmName(\"KotlinApi\")\n\nclass Greeter(private val name: String) {\n    fun greet(): String = \"Hello, $name\"\n}\n\nfun topLevelGreeting(): String = \"Hi from top level\"\n\nfun main() {\n    println(Greeter(\"Sara\").greet())\n    println(topLevelGreeting())\n    println(\"Java class facade: KotlinApi\")\n}\n// Kotlin lesson 863: Calling Kotlin from Java",
        "Hello, Sara\nHi from top level\nJava class facade: KotlinApi\nنکته: مثال درس «Calling Kotlin from Java» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "در کد جدید Kotlin بنویسید و برای سازگاری با Java از annotationها و نام‌گذاری روشن استفاده کنید.",
        "kotlin");

    add(864,
        "Java Classes in Kotlin",
        "این درس به موضوع «Java Classes in Kotlin» در بخش تعامل Kotlin و Java می‌پردازد. فراخوانی Java از Kotlin و Kotlin از Java، کلاس‌ها و اینترفیس‌ها و متدها و propertyها، platform typeها، nullability، جنریک‌ها، SAM conversion، اعضای static و companion، توابع سطح بالا، annotationهای @Jvm*، مجموعه‌ها و مهاجرت تدریجی را یاد می‌گیرید.",
        ["Java Classes in Kotlin: مرز میان کد Kotlin و Java و نوع nullable در آن مرز را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Java Classes in Kotlin: platform typeها می‌توانند null باشند و کاتلین شما را از همه خطرها محافظت نمی‌کند؛ در مرز Java بررسی null انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس Kotlin با @JvmStatic و @JvmOverloads بسازید و آن را از Java فراخوانی کنید."],
        "import java.util.ArrayList\n\nclass FixedList(private val items: List<String>) : ArrayList<String>(items)\n\nfun main() {\n    val list = FixedList(listOf(\"a\", \"b\"))\n    println(list)\n    println(list.size)\n    println(list is ArrayList<*>)\n}\n// Kotlin lesson 864: Java Classes in Kotlin",
        "[a, b]\n2\ntrue\nنکته: مثال درس «Java Classes in Kotlin» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "در کد جدید Kotlin بنویسید و برای سازگاری با Java از annotationها و نام‌گذاری روشن استفاده کنید.",
        "kotlin");

    add(865,
        "Java Interfaces in Kotlin",
        "این درس به موضوع «Java Interfaces in Kotlin» در بخش تعامل Kotlin و Java می‌پردازد. فراخوانی Java از Kotlin و Kotlin از Java، کلاس‌ها و اینترفیس‌ها و متدها و propertyها، platform typeها، nullability، جنریک‌ها، SAM conversion، اعضای static و companion، توابع سطح بالا، annotationهای @Jvm*، مجموعه‌ها و مهاجرت تدریجی را یاد می‌گیرید.",
        ["Java Interfaces in Kotlin: مرز میان کد Kotlin و Java و نوع nullable در آن مرز را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Java Interfaces in Kotlin: platform typeها می‌توانند null باشند و کاتلین شما را از همه خطرها محافظت نمی‌کند؛ در مرز Java بررسی null انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس Kotlin با @JvmStatic و @JvmOverloads بسازید و آن را از Java فراخوانی کنید."],
        "fun main() {\n    val comparator = java.util.Comparator<Int> { a, b -> a - b }\n    println(comparator.compare(5, 3) > 0)\n}\n// Kotlin lesson 865: Java Interfaces in Kotlin",
        "خروجی نمونه:\ntrue\nنکته: خروجی نمونهٔ درس «Java Interfaces in Kotlin» را با کد مقایسه کنید.",
        "در کد جدید Kotlin بنویسید و برای سازگاری با Java از annotationها و نام‌گذاری روشن استفاده کنید.",
        "kotlin");

    add(866,
        "Java Methods in Kotlin",
        "این درس به موضوع «Java Methods in Kotlin» در بخش تعامل Kotlin و Java می‌پردازد. فراخوانی Java از Kotlin و Kotlin از Java، کلاس‌ها و اینترفیس‌ها و متدها و propertyها، platform typeها، nullability، جنریک‌ها، SAM conversion، اعضای static و companion، توابع سطح بالا، annotationهای @Jvm*، مجموعه‌ها و مهاجرت تدریجی را یاد می‌گیرید.",
        ["Java Methods in Kotlin: مرز میان کد Kotlin و Java و نوع nullable در آن مرز را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Java Methods in Kotlin: platform typeها می‌توانند null باشند و کاتلین شما را از همه خطرها محافظت نمی‌کند؛ در مرز Java بررسی null انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس Kotlin با @JvmStatic و @JvmOverloads بسازید و آن را از Java فراخوانی کنید."],
        "fun main() {\n    val builder = StringBuilder()\n    builder.append(\"Hello\")\n    builder.append(\" \")\n    builder.append(\"World\")\n    println(builder.toString())\n\n    val formatted = String.format(\"%s has %d items\", \"Cart\", 3)\n    println(formatted)\n\n    println(Math.max(10, 25))\n}\n// Kotlin lesson 866: Java Methods in Kotlin",
        "Hello World\nCart has 3 items\n25\nنکته: مثال درس «Java Methods in Kotlin» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "در کد جدید Kotlin بنویسید و برای سازگاری با Java از annotationها و نام‌گذاری روشن استفاده کنید.",
        "kotlin");

    add(867,
        "Java Properties in Kotlin",
        "این درس به موضوع «Java Properties in Kotlin» در بخش تعامل Kotlin و Java می‌پردازد. فراخوانی Java از Kotlin و Kotlin از Java، کلاس‌ها و اینترفیس‌ها و متدها و propertyها، platform typeها، nullability، جنریک‌ها، SAM conversion، اعضای static و companion، توابع سطح بالا، annotationهای @Jvm*، مجموعه‌ها و مهاجرت تدریجی را یاد می‌گیرید.",
        ["Java Properties in Kotlin: مرز میان کد Kotlin و Java و نوع nullable در آن مرز را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Java Properties in Kotlin: platform typeها می‌توانند null باشند و کاتلین شما را از همه خطرها محافظت نمی‌کند؛ در مرز Java بررسی null انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس Kotlin با @JvmStatic و @JvmOverloads بسازید و آن را از Java فراخوانی کنید."],
        "class JavaLikeBean {\n    var name: String = \"مهمان\"\n}\n\nfun main() {\n    val bean = JavaLikeBean()\n    bean.name = \"سارا\"\n    println(bean.name)\n}\n// Kotlin lesson 867: Java Properties in Kotlin",
        "خروجی نمونه:\nسارا\nنکته: خروجی نمونهٔ درس «Java Properties in Kotlin» را با کد مقایسه کنید.",
        "در کد جدید Kotlin بنویسید و برای سازگاری با Java از annotationها و نام‌گذاری روشن استفاده کنید.",
        "kotlin");

    add(868,
        "Platform Types",
        "این درس به موضوع «Platform Types» در بخش تعامل Kotlin و Java می‌پردازد. فراخوانی Java از Kotlin و Kotlin از Java، کلاس‌ها و اینترفیس‌ها و متدها و propertyها، platform typeها، nullability، جنریک‌ها، SAM conversion، اعضای static و companion، توابع سطح بالا، annotationهای @Jvm*، مجموعه‌ها و مهاجرت تدریجی را یاد می‌گیرید.",
        ["Platform Types: مرز میان کد Kotlin و Java و نوع nullable در آن مرز را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Platform Types: platform typeها می‌توانند null باشند و کاتلین شما را از همه خطرها محافظت نمی‌کند؛ در مرز Java بررسی null انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس Kotlin با @JvmStatic و @JvmOverloads بسازید و آن را از Java فراخوانی کنید."],
        "fun printJavaString(value: String?) {\n    // A Java method may return null even if it looks non-null in Kotlin.\n    val result: String? = value\n    println(result?.uppercase() ?: \"EMPTY\")\n}\n\nfun main() {\n    printJavaString(\"hello\")\n    printJavaString(null)\n}\n// Kotlin lesson 868: Platform Types",
        "HELLO\nEMPTY\nنکته: مثال درس «Platform Types» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "در کد جدید Kotlin بنویسید و برای سازگاری با Java از annotationها و نام‌گذاری روشن استفاده کنید.",
        "kotlin");

    add(869,
        "Nullability Interoperability",
        "این درس به موضوع «Nullability Interoperability» در بخش تعامل Kotlin و Java می‌پردازد. فراخوانی Java از Kotlin و Kotlin از Java، کلاس‌ها و اینترفیس‌ها و متدها و propertyها، platform typeها، nullability، جنریک‌ها، SAM conversion، اعضای static و companion، توابع سطح بالا، annotationهای @Jvm*، مجموعه‌ها و مهاجرت تدریجی را یاد می‌گیرید.",
        ["Nullability Interoperability: مرز میان کد Kotlin و Java و نوع nullable در آن مرز را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Nullability Interoperability: platform typeها می‌توانند null باشند و کاتلین شما را از همه خطرها محافظت نمی‌کند؛ در مرز Java بررسی null انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس Kotlin با @JvmStatic و @JvmOverloads بسازید و آن را از Java فراخوانی کنید."],
        "fun findName(id: Int): String? = if (id == 1) \"Sara\" else null\n\nfun nameLength(value: String): Int = value.length\n\nfun main() {\n    val name = findName(2)\n    println(name?.length ?: 0)\n    println(nameLength(\"Kotlin\"))\n}\n// Kotlin lesson 869: Nullability Interoperability",
        "0\n6\nنکته: مثال درس «Nullability Interoperability» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "در کد جدید Kotlin بنویسید و برای سازگاری با Java از annotationها و نام‌گذاری روشن استفاده کنید.",
        "kotlin");

    add(870,
        "Java Generics Interoperability",
        "این درس به موضوع «Java Generics Interoperability» در بخش تعامل Kotlin و Java می‌پردازد. فراخوانی Java از Kotlin و Kotlin از Java، کلاس‌ها و اینترفیس‌ها و متدها و propertyها، platform typeها، nullability، جنریک‌ها، SAM conversion، اعضای static و companion، توابع سطح بالا، annotationهای @Jvm*، مجموعه‌ها و مهاجرت تدریجی را یاد می‌گیرید.",
        ["Java Generics Interoperability: مرز میان کد Kotlin و Java و نوع nullable در آن مرز را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Java Generics Interoperability: platform typeها می‌توانند null باشند و کاتلین شما را از همه خطرها محافظت نمی‌کند؛ در مرز Java بررسی null انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس Kotlin با @JvmStatic و @JvmOverloads بسازید و آن را از Java فراخوانی کنید."],
        "fun main() {\n    val map = java.util.HashMap<String, List<Int>>()\n    map[\"اعداد\"] = listOf(1, 2, 3)\n    println(map[\"اعداد\"]?.sum())\n}\n// Kotlin lesson 870: Java Generics Interoperability",
        "خروجی نمونه:\n6\nنکته: خروجی نمونهٔ درس «Java Generics Interoperability» را با کد مقایسه کنید.",
        "در کد جدید Kotlin بنویسید و برای سازگاری با Java از annotationها و نام‌گذاری روشن استفاده کنید.",
        "kotlin");

    add(871,
        "SAM Conversions with Java",
        "این درس به موضوع «SAM Conversions with Java» در بخش تعامل Kotlin و Java می‌پردازد. فراخوانی Java از Kotlin و Kotlin از Java، کلاس‌ها و اینترفیس‌ها و متدها و propertyها، platform typeها، nullability، جنریک‌ها، SAM conversion، اعضای static و companion، توابع سطح بالا، annotationهای @Jvm*، مجموعه‌ها و مهاجرت تدریجی را یاد می‌گیرید.",
        ["SAM Conversions with Java: مرز میان کد Kotlin و Java و نوع nullable در آن مرز را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "SAM Conversions with Java: platform typeها می‌توانند null باشند و کاتلین شما را از همه خطرها محافظت نمی‌کند؛ در مرز Java بررسی null انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس Kotlin با @JvmStatic و @JvmOverloads بسازید و آن را از Java فراخوانی کنید."],
        "fun main() {\n    val runnable = Runnable { println(\"اجرای Runnable\") }\n    runnable.run()\n    val thread = Thread(runnable)\n    println(thread.name.isNotEmpty())\n}\n// Kotlin lesson 871: SAM Conversions with Java",
        "خروجی نمونه:\nاجرای Runnable\ntrue\nنکته: خروجی نمونهٔ درس «SAM Conversions with Java» را با کد مقایسه کنید.",
        "در کد جدید Kotlin بنویسید و برای سازگاری با Java از annotationها و نام‌گذاری روشن استفاده کنید.",
        "kotlin");

    add(872,
        "Static Members Interoperability",
        "این درس به موضوع «Static Members Interoperability» در بخش تعامل Kotlin و Java می‌پردازد. فراخوانی Java از Kotlin و Kotlin از Java، کلاس‌ها و اینترفیس‌ها و متدها و propertyها، platform typeها، nullability، جنریک‌ها، SAM conversion، اعضای static و companion، توابع سطح بالا، annotationهای @Jvm*، مجموعه‌ها و مهاجرت تدریجی را یاد می‌گیرید.",
        ["Static Members Interoperability: مرز میان کد Kotlin و Java و نوع nullable در آن مرز را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Static Members Interoperability: platform typeها می‌توانند null باشند و کاتلین شما را از همه خطرها محافظت نمی‌کند؛ در مرز Java بررسی null انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس Kotlin با @JvmStatic و @JvmOverloads بسازید و آن را از Java فراخوانی کنید."],
        "fun main() {\n    val value = Integer.parseInt(\"42\")\n    println(value + 1)\n    println(Math.max(3, 8))\n}\n// Kotlin lesson 872: Static Members Interoperability",
        "خروجی نمونه:\n43\n8\nنکته: خروجی نمونهٔ درس «Static Members Interoperability» را با کد مقایسه کنید.",
        "در کد جدید Kotlin بنویسید و برای سازگاری با Java از annotationها و نام‌گذاری روشن استفاده کنید.",
        "kotlin");

    add(873,
        "Companion Objects and Java",
        "این درس به موضوع «Companion Objects and Java» در بخش تعامل Kotlin و Java می‌پردازد. فراخوانی Java از Kotlin و Kotlin از Java، کلاس‌ها و اینترفیس‌ها و متدها و propertyها، platform typeها، nullability، جنریک‌ها، SAM conversion، اعضای static و companion، توابع سطح بالا، annotationهای @Jvm*، مجموعه‌ها و مهاجرت تدریجی را یاد می‌گیرید.",
        ["Companion Objects and Java: مرز میان کد Kotlin و Java و نوع nullable در آن مرز را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Companion Objects and Java: platform typeها می‌توانند null باشند و کاتلین شما را از همه خطرها محافظت نمی‌کند؛ در مرز Java بررسی null انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس Kotlin با @JvmStatic و @JvmOverloads بسازید و آن را از Java فراخوانی کنید."],
        "class Factory {\n    companion object {\n        @JvmStatic\n        fun create(): String = \"ساخته شد\"\n    }\n}\n\nfun main() {\n    println(Factory.create())\n}\n// Kotlin lesson 873: Companion Objects and Java",
        "خروجی نمونه:\nساخته شد\nنکته: خروجی نمونهٔ درس «Companion Objects and Java» را با کد مقایسه کنید.",
        "در کد جدید Kotlin بنویسید و برای سازگاری با Java از annotationها و نام‌گذاری روشن استفاده کنید.",
        "kotlin");

    add(874,
        "Top-Level Functions and Java",
        "این درس به موضوع «Top-Level Functions and Java» در بخش تعامل Kotlin و Java می‌پردازد. فراخوانی Java از Kotlin و Kotlin از Java، کلاس‌ها و اینترفیس‌ها و متدها و propertyها، platform typeها، nullability، جنریک‌ها، SAM conversion، اعضای static و companion، توابع سطح بالا، annotationهای @Jvm*، مجموعه‌ها و مهاجرت تدریجی را یاد می‌گیرید.",
        ["Top-Level Functions and Java: مرز میان کد Kotlin و Java و نوع nullable در آن مرز را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Top-Level Functions and Java: platform typeها می‌توانند null باشند و کاتلین شما را از همه خطرها محافظت نمی‌کند؛ در مرز Java بررسی null انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس Kotlin با @JvmStatic و @JvmOverloads بسازید و آن را از Java فراخوانی کنید."],
        "@file:JvmName(\"GreetingUtils\")\npackage demo\n\nfun greeting(name: String): String = \"سلام $name\"\n\nfun main() {\n    println(greeting(\"علی\"))\n}\n// Kotlin lesson 874: Top-Level Functions and Java",
        "خروجی نمونه:\nسلام علی\nنکته: از Java با نام GreetingUtils.greeting فراخوانی می‌شود.",
        "در کد جدید Kotlin بنویسید و برای سازگاری با Java از annotationها و نام‌گذاری روشن استفاده کنید.",
        "kotlin");

    add(875,
        "@JvmStatic",
        "این درس به موضوع «@JvmStatic» در بخش تعامل Kotlin و Java می‌پردازد. فراخوانی Java از Kotlin و Kotlin از Java، کلاس‌ها و اینترفیس‌ها و متدها و propertyها، platform typeها، nullability، جنریک‌ها، SAM conversion، اعضای static و companion، توابع سطح بالا، annotationهای @Jvm*، مجموعه‌ها و مهاجرت تدریجی را یاد می‌گیرید.",
        ["@JvmStatic: مرز میان کد Kotlin و Java و نوع nullable در آن مرز را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "@JvmStatic: platform typeها می‌توانند null باشند و کاتلین شما را از همه خطرها محافظت نمی‌کند؛ در مرز Java بررسی null انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس Kotlin با @JvmStatic و @JvmOverloads بسازید و آن را از Java فراخوانی کنید."],
        "class MathUtils {\n    companion object {\n        @JvmStatic\n        fun square(n: Int): Int = n * n\n\n        fun cube(n: Int): Int = n * n * n\n    }\n}\n\nfun main() {\n    println(MathUtils.square(5))\n    println(MathUtils.cube(3))\n    println(\"Java calls MathUtils.square(5) directly\")\n}\n// Kotlin lesson 875: @JvmStatic",
        "25\n27\nJava calls MathUtils.square(5) directly\nنکته: مثال درس «@JvmStatic» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "در کد جدید Kotlin بنویسید و برای سازگاری با Java از annotationها و نام‌گذاری روشن استفاده کنید.",
        "kotlin");

    add(876,
        "@JvmField",
        "این درس به موضوع «@JvmField» در بخش تعامل Kotlin و Java می‌پردازد. فراخوانی Java از Kotlin و Kotlin از Java، کلاس‌ها و اینترفیس‌ها و متدها و propertyها، platform typeها، nullability، جنریک‌ها، SAM conversion، اعضای static و companion، توابع سطح بالا، annotationهای @Jvm*، مجموعه‌ها و مهاجرت تدریجی را یاد می‌گیرید.",
        ["@JvmField: مرز میان کد Kotlin و Java و نوع nullable در آن مرز را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "@JvmField: platform typeها می‌توانند null باشند و کاتلین شما را از همه خطرها محافظت نمی‌کند؛ در مرز Java بررسی null انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس Kotlin با @JvmStatic و @JvmOverloads بسازید و آن را از Java فراخوانی کنید."],
        "class Config {\n    @JvmField\n    var debug: Boolean = false\n\n    @JvmField\n    val version: Int = 2\n}\n\nfun main() {\n    val config = Config()\n    println(config.debug)\n    config.debug = true\n    println(config.debug)\n    println(config.version)\n}\n// Kotlin lesson 876: @JvmField",
        "false\ntrue\n2\nنکته: مثال درس «@JvmField» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "در کد جدید Kotlin بنویسید و برای سازگاری با Java از annotationها و نام‌گذاری روشن استفاده کنید.",
        "kotlin");

    add(877,
        "@JvmOverloads",
        "این درس به موضوع «@JvmOverloads» در بخش تعامل Kotlin و Java می‌پردازد. فراخوانی Java از Kotlin و Kotlin از Java، کلاس‌ها و اینترفیس‌ها و متدها و propertyها، platform typeها، nullability، جنریک‌ها، SAM conversion، اعضای static و companion، توابع سطح بالا، annotationهای @Jvm*، مجموعه‌ها و مهاجرت تدریجی را یاد می‌گیرید.",
        ["@JvmOverloads: مرز میان کد Kotlin و Java و نوع nullable در آن مرز را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "@JvmOverloads: platform typeها می‌توانند null باشند و کاتلین شما را از همه خطرها محافظت نمی‌کند؛ در مرز Java بررسی null انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس Kotlin با @JvmStatic و @JvmOverloads بسازید و آن را از Java فراخوانی کنید."],
        "class Button @JvmOverloads constructor(\n    val text: String,\n    val width: Int = 100,\n    val height: Int = 40\n) {\n    fun describe(): String = \"$text ($width x $height)\"\n}\n\nfun main() {\n    println(Button(\"OK\").describe())\n    println(Button(\"Cancel\", 120).describe())\n    println(Button(\"Save\", 80, 30).describe())\n}\n// Kotlin lesson 877: @JvmOverloads",
        "OK (100 x 40)\nCancel (120 x 40)\nSave (80 x 30)\nنکته: مثال درس «@JvmOverloads» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "در کد جدید Kotlin بنویسید و برای سازگاری با Java از annotationها و نام‌گذاری روشن استفاده کنید.",
        "kotlin");

    add(878,
        "@JvmName",
        "این درس به موضوع «@JvmName» در بخش تعامل Kotlin و Java می‌پردازد. فراخوانی Java از Kotlin و Kotlin از Java، کلاس‌ها و اینترفیس‌ها و متدها و propertyها، platform typeها، nullability، جنریک‌ها، SAM conversion، اعضای static و companion، توابع سطح بالا، annotationهای @Jvm*، مجموعه‌ها و مهاجرت تدریجی را یاد می‌گیرید.",
        ["@JvmName: مرز میان کد Kotlin و Java و نوع nullable در آن مرز را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "@JvmName: platform typeها می‌توانند null باشند و کاتلین شما را از همه خطرها محافظت نمی‌کند؛ در مرز Java بررسی null انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس Kotlin با @JvmStatic و @JvmOverloads بسازید و آن را از Java فراخوانی کنید."],
        "@file:JvmName(\"StringUtils\")\n\nfun String.initials(): String =\n    split(\" \")\n        .filter { it.isNotBlank() }\n        .joinToString(\"\") { it.first().uppercase() }\n\nfun main() {\n    println(\"sara ahmadi\".initials())\n    println(\"File facade: StringUtils\")\n}\n// Kotlin lesson 878: @JvmName",
        "SA\nFile facade: StringUtils\nنکته: مثال درس «@JvmName» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "در کد جدید Kotlin بنویسید و برای سازگاری با Java از annotationها و نام‌گذاری روشن استفاده کنید.",
        "kotlin");

    add(879,
        "Java Collections Interoperability",
        "این درس به موضوع «Java Collections Interoperability» در بخش تعامل Kotlin و Java می‌پردازد. فراخوانی Java از Kotlin و Kotlin از Java، کلاس‌ها و اینترفیس‌ها و متدها و propertyها، platform typeها، nullability، جنریک‌ها، SAM conversion، اعضای static و companion، توابع سطح بالا، annotationهای @Jvm*، مجموعه‌ها و مهاجرت تدریجی را یاد می‌گیرید.",
        ["Java Collections Interoperability: مرز میان کد Kotlin و Java و نوع nullable در آن مرز را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Java Collections Interoperability: platform typeها می‌توانند null باشند و کاتلین شما را از همه خطرها محافظت نمی‌کند؛ در مرز Java بررسی null انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس Kotlin با @JvmStatic و @JvmOverloads بسازید و آن را از Java فراخوانی کنید."],
        "fun main() {\n    val list: MutableList<String> = java.util.ArrayList()\n    list.add(\"الف\")\n    list.add(\"ب\")\n    val map: MutableMap<String, Int> = java.util.HashMap()\n    map[\"الف\"] = 1\n    println(\"$list ${map[\"الف\"]}\")\n}\n// Kotlin lesson 879: Java Collections Interoperability",
        "خروجی نمونه:\n[الف, ب] 1\nنکته: خروجی نمونهٔ درس «Java Collections Interoperability» را با کد مقایسه کنید.",
        "در کد جدید Kotlin بنویسید و برای سازگاری با Java از annotationها و نام‌گذاری روشن استفاده کنید.",
        "kotlin");

    add(880,
        "Java-Kotlin Migration",
        "این درس به موضوع «Java-Kotlin Migration» در بخش تعامل Kotlin و Java می‌پردازد. فراخوانی Java از Kotlin و Kotlin از Java، کلاس‌ها و اینترفیس‌ها و متدها و propertyها، platform typeها، nullability، جنریک‌ها، SAM conversion، اعضای static و companion، توابع سطح بالا، annotationهای @Jvm*، مجموعه‌ها و مهاجرت تدریجی را یاد می‌گیرید.",
        ["Java-Kotlin Migration: مرز میان کد Kotlin و Java و نوع nullable در آن مرز را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Java-Kotlin Migration: platform typeها می‌توانند null باشند و کاتلین شما را از همه خطرها محافظت نمی‌کند؛ در مرز Java بررسی null انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس Kotlin با @JvmStatic و @JvmOverloads بسازید و آن را از Java فراخوانی کنید."],
        "fun main() {\n    val legacy = java.util.Date(0L)\n    val modern = java.time.Instant.ofEpochMilli(legacy.time)\n    println(modern.toEpochMilli())\n}\n// Kotlin lesson 880: Java-Kotlin Migration",
        "خروجی نمونه:\n0\nنکته: در مهاجرت تدریجی، کد Java و Kotlin می‌توانند در یک ماژول کنار هم زندگی کنند.",
        "در کد جدید Kotlin بنویسید و برای سازگاری با Java از annotationها و نام‌گذاری روشن استفاده کنید.",
        "kotlin");

})();
