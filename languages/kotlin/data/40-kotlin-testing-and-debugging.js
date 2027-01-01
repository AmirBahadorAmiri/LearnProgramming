(function () {
    const add = kotlinGroup("40. Kotlin Testing and Debugging");

    add(811,
        "Introduction to Testing",
        "این درس به موضوع «Introduction to Testing» در بخش تست و اشکال‌زدایی می‌پردازد. انواع تست، تست واحد و یکپارچگی و functional و E2E، kotlin.test، assertها، JUnit 4/5، fixture، تست پارامتری، Mocking و MockK، پوشش تست، دیباگ، breakpointها، stack trace، log و diagnostics و ابزارهای IDE را یاد می‌گیرید.",
        ["Introduction to Testing: رفتار موردنظر و حالت‌های مرزی آن را به یک تست کوچک و قابل تکرار تبدیل کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Introduction to Testing: تست باید مستقل، سریع و معین باشد و نام آن رفتار را توصیف کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای یک تابع کوچک دو تست موفق و یک تست خطا بنویسید و stack trace خطا را تحلیل کنید."],
        "fun add(a: Int, b: Int) = a + b\n\nfun main() {\n    val expected = 5\n    val actual = add(2, 3)\n    println(if (actual == expected) \"تست موفق\" else \"تست ناموفق\")\n}\n// Kotlin lesson 811: Introduction to Testing",
        "خروجی نمونه:\nتست موفق\nنکته: خروجی نمونهٔ درس «Introduction to Testing» را با کد مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و تست را همراه با رفع خطا نگه دارید تا از بازگشت آن جلوگیری شود.",
        "kotlin");

    add(812,
        "Unit Testing",
        "این درس به موضوع «Unit Testing» در بخش تست و اشکال‌زدایی می‌پردازد. انواع تست، تست واحد و یکپارچگی و functional و E2E، kotlin.test، assertها، JUnit 4/5، fixture، تست پارامتری، Mocking و MockK، پوشش تست، دیباگ، breakpointها، stack trace، log و diagnostics و ابزارهای IDE را یاد می‌گیرید.",
        ["Unit Testing: رفتار موردنظر و حالت‌های مرزی آن را به یک تست کوچک و قابل تکرار تبدیل کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Unit Testing: تست باید مستقل، سریع و معین باشد و نام آن رفتار را توصیف کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای یک تابع کوچک دو تست موفق و یک تست خطا بنویسید و stack trace خطا را تحلیل کنید."],
        "import kotlin.test.Test\nimport kotlin.test.assertEquals\nimport kotlin.test.assertFailsWith\n\nclass Calculator {\n    fun divide(a: Int, b: Int): Int {\n        require(b != 0) { \"b must not be zero\" }\n        return a / b\n    }\n}\n\nclass CalculatorTest {\n    @Test\n    fun dividesNumbers() {\n        assertEquals(5, Calculator().divide(10, 2))\n        println(\"divide test passed\")\n    }\n\n    @Test\n    fun rejectsZeroDivisor() {\n        assertFailsWith<IllegalArgumentException> {\n            Calculator().divide(10, 0)\n        }\n    }\n}\n// Kotlin lesson 812: Unit Testing",
        "divide test passed\nنکته: مثال درس «Unit Testing» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و تست را همراه با رفع خطا نگه دارید تا از بازگشت آن جلوگیری شود.",
        "kotlin");

    add(813,
        "Integration Testing",
        "این درس به موضوع «Integration Testing» در بخش تست و اشکال‌زدایی می‌پردازد. انواع تست، تست واحد و یکپارچگی و functional و E2E، kotlin.test، assertها، JUnit 4/5، fixture، تست پارامتری، Mocking و MockK، پوشش تست، دیباگ، breakpointها، stack trace، log و diagnostics و ابزارهای IDE را یاد می‌گیرید.",
        ["Integration Testing: رفتار موردنظر و حالت‌های مرزی آن را به یک تست کوچک و قابل تکرار تبدیل کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Integration Testing: تست باید مستقل، سریع و معین باشد و نام آن رفتار را توصیف کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای یک تابع کوچک دو تست موفق و یک تست خطا بنویسید و stack trace خطا را تحلیل کنید."],
        "class Repository {\n    fun load(): List<String> = listOf(\"الف\", \"ب\")\n}\n\nclass Service(private val repository: Repository) {\n    fun count() = repository.load().size\n}\n\nfun main() {\n    println(Service(Repository()).count())\n}\n// Kotlin lesson 813: Integration Testing",
        "خروجی نمونه:\n2\nنکته: خروجی نمونهٔ درس «Integration Testing» را با کد مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و تست را همراه با رفع خطا نگه دارید تا از بازگشت آن جلوگیری شود.",
        "kotlin");

    add(814,
        "Functional Testing",
        "این درس به موضوع «Functional Testing» در بخش تست و اشکال‌زدایی می‌پردازد. انواع تست، تست واحد و یکپارچگی و functional و E2E، kotlin.test، assertها، JUnit 4/5، fixture، تست پارامتری، Mocking و MockK، پوشش تست، دیباگ، breakpointها، stack trace، log و diagnostics و ابزارهای IDE را یاد می‌گیرید.",
        ["Functional Testing: رفتار موردنظر و حالت‌های مرزی آن را به یک تست کوچک و قابل تکرار تبدیل کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Functional Testing: تست باید مستقل، سریع و معین باشد و نام آن رفتار را توصیف کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای یک تابع کوچک دو تست موفق و یک تست خطا بنویسید و stack trace خطا را تحلیل کنید."],
        "fun isEven(value: Int) = value % 2 == 0\n\nfun main() {\n    val cases = listOf(2 to true, 3 to false)\n    cases.forEach { (input, expected) ->\n        println(\"$input -> ${isEven(input) == expected}\")\n    }\n}\n// Kotlin lesson 814: Functional Testing",
        "خروجی نمونه:\n2 -> true\n3 -> true\nنکته: خروجی نمونهٔ درس «Functional Testing» را با کد مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و تست را همراه با رفع خطا نگه دارید تا از بازگشت آن جلوگیری شود.",
        "kotlin");

    add(815,
        "End-to-End Testing",
        "این درس به موضوع «End-to-End Testing» در بخش تست و اشکال‌زدایی می‌پردازد. انواع تست، تست واحد و یکپارچگی و functional و E2E، kotlin.test، assertها، JUnit 4/5، fixture، تست پارامتری، Mocking و MockK، پوشش تست، دیباگ، breakpointها، stack trace، log و diagnostics و ابزارهای IDE را یاد می‌گیرید.",
        ["End-to-End Testing: رفتار موردنظر و حالت‌های مرزی آن را به یک تست کوچک و قابل تکرار تبدیل کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "End-to-End Testing: تست باید مستقل، سریع و معین باشد و نام آن رفتار را توصیف کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای یک تابع کوچک دو تست موفق و یک تست خطا بنویسید و stack trace خطا را تحلیل کنید."],
        "data class Order(val total: Int)\n\nfun checkout(items: List<Int>): Order = Order(items.sum())\n\nfun main() {\n    val order = checkout(listOf(100, 200))\n    println(order.total)\n}\n// Kotlin lesson 815: End-to-End Testing",
        "خروجی نمونه:\n300\nنکته: خروجی نمونهٔ درس «End-to-End Testing» را با کد مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و تست را همراه با رفع خطا نگه دارید تا از بازگشت آن جلوگیری شود.",
        "kotlin");

    add(816,
        "Kotlin Test",
        "این درس به موضوع «Kotlin Test» در بخش تست و اشکال‌زدایی می‌پردازد. انواع تست، تست واحد و یکپارچگی و functional و E2E، kotlin.test، assertها، JUnit 4/5، fixture، تست پارامتری، Mocking و MockK، پوشش تست، دیباگ، breakpointها، stack trace، log و diagnostics و ابزارهای IDE را یاد می‌گیرید.",
        ["Kotlin Test: رفتار موردنظر و حالت‌های مرزی آن را به یک تست کوچک و قابل تکرار تبدیل کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Test: تست باید مستقل، سریع و معین باشد و نام آن رفتار را توصیف کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای یک تابع کوچک دو تست موفق و یک تست خطا بنویسید و stack trace خطا را تحلیل کنید."],
        "import kotlin.test.Test\nimport kotlin.test.assertEquals\n\nclass StringUtils {\n    fun initials(name: String): String =\n        name.trim()\n            .split(\" \")\n            .filter { it.isNotBlank() }\n            .joinToString(\"\") { it.first().uppercase() }\n}\n\nclass StringUtilsTest {\n    @Test\n    fun buildsInitials() {\n        val result = StringUtils().initials(\"sara ahmadi\")\n        assertEquals(\"SA\", result)\n        println(\"initials test passed\")\n    }\n}\n// Kotlin lesson 816: Kotlin Test",
        "initials test passed\nنکته: مثال درس «Kotlin Test» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و تست را همراه با رفع خطا نگه دارید تا از بازگشت آن جلوگیری شود.",
        "kotlin");

    add(817,
        "kotlin.test",
        "این درس به موضوع «kotlin.test» در بخش تست و اشکال‌زدایی می‌پردازد. انواع تست، تست واحد و یکپارچگی و functional و E2E، kotlin.test، assertها، JUnit 4/5، fixture، تست پارامتری، Mocking و MockK، پوشش تست، دیباگ، breakpointها، stack trace، log و diagnostics و ابزارهای IDE را یاد می‌گیرید.",
        ["kotlin.test: رفتار موردنظر و حالت‌های مرزی آن را به یک تست کوچک و قابل تکرار تبدیل کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "kotlin.test: تست باید مستقل، سریع و معین باشد و نام آن رفتار را توصیف کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای یک تابع کوچک دو تست موفق و یک تست خطا بنویسید و stack trace خطا را تحلیل کنید."],
        "import kotlin.test.Test\nimport kotlin.test.assertEquals\n\nclass StringUtils {\n    fun initials(name: String): String =\n        name.trim()\n            .split(\" \")\n            .filter { it.isNotBlank() }\n            .joinToString(\"\") { it.first().uppercase() }\n}\n\nclass StringUtilsTest {\n    @Test\n    fun buildsInitials() {\n        val result = StringUtils().initials(\"sara ahmadi\")\n        assertEquals(\"SA\", result)\n        println(\"initials test passed\")\n    }\n}\n// Kotlin lesson 817: kotlin.test",
        "initials test passed\nنکته: مثال درس «kotlin.test» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و تست را همراه با رفع خطا نگه دارید تا از بازگشت آن جلوگیری شود.",
        "kotlin");

    add(818,
        "Assertions",
        "این درس به موضوع «Assertions» در بخش تست و اشکال‌زدایی می‌پردازد. انواع تست، تست واحد و یکپارچگی و functional و E2E، kotlin.test، assertها، JUnit 4/5، fixture، تست پارامتری، Mocking و MockK، پوشش تست، دیباگ، breakpointها، stack trace، log و diagnostics و ابزارهای IDE را یاد می‌گیرید.",
        ["Assertions: رفتار موردنظر و حالت‌های مرزی آن را به یک تست کوچک و قابل تکرار تبدیل کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Assertions: تست باید مستقل، سریع و معین باشد و نام آن رفتار را توصیف کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای یک تابع کوچک دو تست موفق و یک تست خطا بنویسید و stack trace خطا را تحلیل کنید."],
        "import kotlin.test.assertEquals\nimport kotlin.test.assertTrue\n\nfun main() {\n    assertEquals(4, 2 + 2)\n    assertTrue(\"سلام\".isNotEmpty())\n    println(\"همهٔ assertionها موفق بودند\")\n}\n// Kotlin lesson 818: Assertions",
        "خروجی نمونه:\nهمهٔ assertionها موفق بودند\nنکته: خروجی نمونهٔ درس «Assertions» را با کد مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و تست را همراه با رفع خطا نگه دارید تا از بازگشت آن جلوگیری شود.",
        "kotlin");

    add(819,
        "assertEquals()",
        "این درس به موضوع «assertEquals()» در بخش تست و اشکال‌زدایی می‌پردازد. انواع تست، تست واحد و یکپارچگی و functional و E2E، kotlin.test، assertها، JUnit 4/5، fixture، تست پارامتری، Mocking و MockK، پوشش تست، دیباگ، breakpointها، stack trace، log و diagnostics و ابزارهای IDE را یاد می‌گیرید.",
        ["assertEquals(): رفتار موردنظر و حالت‌های مرزی آن را به یک تست کوچک و قابل تکرار تبدیل کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "assertEquals(): تست باید مستقل، سریع و معین باشد و نام آن رفتار را توصیف کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای یک تابع کوچک دو تست موفق و یک تست خطا بنویسید و stack trace خطا را تحلیل کنید."],
        "import kotlin.test.assertEquals\n\nfun main() {\n    assertEquals(5, 2 + 3)\n    println(\"برابری تأیید شد\")\n}\n// Kotlin lesson 819: assertEquals()",
        "خروجی نمونه:\nبرابری تأیید شد\nنکته: خروجی نمونهٔ درس «assertEquals()» را با کد مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و تست را همراه با رفع خطا نگه دارید تا از بازگشت آن جلوگیری شود.",
        "kotlin");

    add(820,
        "assertNotEquals()",
        "این درس به موضوع «assertNotEquals()» در بخش تست و اشکال‌زدایی می‌پردازد. انواع تست، تست واحد و یکپارچگی و functional و E2E، kotlin.test، assertها، JUnit 4/5، fixture، تست پارامتری، Mocking و MockK، پوشش تست، دیباگ، breakpointها، stack trace، log و diagnostics و ابزارهای IDE را یاد می‌گیرید.",
        ["assertNotEquals(): رفتار موردنظر و حالت‌های مرزی آن را به یک تست کوچک و قابل تکرار تبدیل کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "assertNotEquals(): تست باید مستقل، سریع و معین باشد و نام آن رفتار را توصیف کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای یک تابع کوچک دو تست موفق و یک تست خطا بنویسید و stack trace خطا را تحلیل کنید."],
        "import kotlin.test.assertNotEquals\n\nfun main() {\n    assertNotEquals(4, 2 + 3)\n    println(\"عدم برابری تأیید شد\")\n}\n// Kotlin lesson 820: assertNotEquals()",
        "خروجی نمونه:\nعدم برابری تأیید شد\nنکته: خروجی نمونهٔ درس «assertNotEquals()» را با کد مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و تست را همراه با رفع خطا نگه دارید تا از بازگشت آن جلوگیری شود.",
        "kotlin");

    add(821,
        "assertTrue()",
        "این درس به موضوع «assertTrue()» در بخش تست و اشکال‌زدایی می‌پردازد. انواع تست، تست واحد و یکپارچگی و functional و E2E، kotlin.test، assertها، JUnit 4/5، fixture، تست پارامتری، Mocking و MockK، پوشش تست، دیباگ، breakpointها، stack trace، log و diagnostics و ابزارهای IDE را یاد می‌گیرید.",
        ["assertTrue(): رفتار موردنظر و حالت‌های مرزی آن را به یک تست کوچک و قابل تکرار تبدیل کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "assertTrue(): تست باید مستقل، سریع و معین باشد و نام آن رفتار را توصیف کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای یک تابع کوچک دو تست موفق و یک تست خطا بنویسید و stack trace خطا را تحلیل کنید."],
        "import kotlin.test.assertTrue\n\nfun main() {\n    assertTrue(10 > 5)\n    println(\"شرط درست است\")\n}\n// Kotlin lesson 821: assertTrue()",
        "خروجی نمونه:\nشرط درست است\nنکته: خروجی نمونهٔ درس «assertTrue()» را با کد مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و تست را همراه با رفع خطا نگه دارید تا از بازگشت آن جلوگیری شود.",
        "kotlin");

    add(822,
        "assertFalse()",
        "این درس به موضوع «assertFalse()» در بخش تست و اشکال‌زدایی می‌پردازد. انواع تست، تست واحد و یکپارچگی و functional و E2E، kotlin.test، assertها، JUnit 4/5، fixture، تست پارامتری، Mocking و MockK، پوشش تست، دیباگ، breakpointها، stack trace، log و diagnostics و ابزارهای IDE را یاد می‌گیرید.",
        ["assertFalse(): رفتار موردنظر و حالت‌های مرزی آن را به یک تست کوچک و قابل تکرار تبدیل کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "assertFalse(): تست باید مستقل، سریع و معین باشد و نام آن رفتار را توصیف کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای یک تابع کوچک دو تست موفق و یک تست خطا بنویسید و stack trace خطا را تحلیل کنید."],
        "import kotlin.test.assertFalse\n\nfun main() {\n    assertFalse(3 > 5)\n    println(\"شرط نادرست است\")\n}\n// Kotlin lesson 822: assertFalse()",
        "خروجی نمونه:\nشرط نادرست است\nنکته: خروجی نمونهٔ درس «assertFalse()» را با کد مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و تست را همراه با رفع خطا نگه دارید تا از بازگشت آن جلوگیری شود.",
        "kotlin");

    add(823,
        "assertNull()",
        "این درس به موضوع «assertNull()» در بخش تست و اشکال‌زدایی می‌پردازد. انواع تست، تست واحد و یکپارچگی و functional و E2E، kotlin.test، assertها، JUnit 4/5، fixture، تست پارامتری، Mocking و MockK، پوشش تست، دیباگ، breakpointها، stack trace، log و diagnostics و ابزارهای IDE را یاد می‌گیرید.",
        ["assertNull(): رفتار موردنظر و حالت‌های مرزی آن را به یک تست کوچک و قابل تکرار تبدیل کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "assertNull(): تست باید مستقل، سریع و معین باشد و نام آن رفتار را توصیف کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای یک تابع کوچک دو تست موفق و یک تست خطا بنویسید و stack trace خطا را تحلیل کنید."],
        "import kotlin.test.assertNull\n\nfun main() {\n    val value: String? = null\n    assertNull(value)\n    println(\"مقدار null است\")\n}\n// Kotlin lesson 823: assertNull()",
        "خروجی نمونه:\nمقدار null است\nنکته: خروجی نمونهٔ درس «assertNull()» را با کد مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و تست را همراه با رفع خطا نگه دارید تا از بازگشت آن جلوگیری شود.",
        "kotlin");

    add(824,
        "assertNotNull()",
        "این درس به موضوع «assertNotNull()» در بخش تست و اشکال‌زدایی می‌پردازد. انواع تست، تست واحد و یکپارچگی و functional و E2E، kotlin.test، assertها، JUnit 4/5، fixture، تست پارامتری، Mocking و MockK، پوشش تست، دیباگ، breakpointها، stack trace، log و diagnostics و ابزارهای IDE را یاد می‌گیرید.",
        ["assertNotNull(): رفتار موردنظر و حالت‌های مرزی آن را به یک تست کوچک و قابل تکرار تبدیل کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "assertNotNull(): تست باید مستقل، سریع و معین باشد و نام آن رفتار را توصیف کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای یک تابع کوچک دو تست موفق و یک تست خطا بنویسید و stack trace خطا را تحلیل کنید."],
        "import kotlin.test.assertNotNull\n\nfun main() {\n    val value: String? = \"سلام\"\n    val text = assertNotNull(value)\n    println(text)\n}\n// Kotlin lesson 824: assertNotNull()",
        "خروجی نمونه:\nسلام\nنکته: خروجی نمونهٔ درس «assertNotNull()» را با کد مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و تست را همراه با رفع خطا نگه دارید تا از بازگشت آن جلوگیری شود.",
        "kotlin");

    add(825,
        "JUnit",
        "این درس به موضوع «JUnit» در بخش تست و اشکال‌زدایی می‌پردازد. انواع تست، تست واحد و یکپارچگی و functional و E2E، kotlin.test، assertها، JUnit 4/5، fixture، تست پارامتری، Mocking و MockK، پوشش تست، دیباگ، breakpointها، stack trace، log و diagnostics و ابزارهای IDE را یاد می‌گیرید.",
        ["JUnit: رفتار موردنظر و حالت‌های مرزی آن را به یک تست کوچک و قابل تکرار تبدیل کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "JUnit: تست باید مستقل، سریع و معین باشد و نام آن رفتار را توصیف کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای یک تابع کوچک دو تست موفق و یک تست خطا بنویسید و stack trace خطا را تحلیل کنید."],
        "import org.junit.jupiter.api.BeforeEach\nimport org.junit.jupiter.api.Test\nimport org.junit.jupiter.api.Assertions.assertEquals\n\nclass PriceCalculator {\n    fun total(price: Int, quantity: Int): Int = price * quantity\n}\n\nclass PriceCalculatorTest {\n    private lateinit var calculator: PriceCalculator\n\n    @BeforeEach\n    fun setUp() {\n        calculator = PriceCalculator()\n    }\n\n    @Test\n    fun multipliesPriceByQuantity() {\n        assertEquals(300, calculator.total(100, 3))\n        println(\"JUnit test passed\")\n    }\n}\n// Kotlin lesson 825: JUnit",
        "JUnit test passed\nنکته: مثال درس «JUnit» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و تست را همراه با رفع خطا نگه دارید تا از بازگشت آن جلوگیری شود.",
        "kotlin");

    add(826,
        "JUnit 5",
        "این درس به موضوع «JUnit 5» در بخش تست و اشکال‌زدایی می‌پردازد. انواع تست، تست واحد و یکپارچگی و functional و E2E، kotlin.test، assertها، JUnit 4/5، fixture، تست پارامتری، Mocking و MockK، پوشش تست، دیباگ، breakpointها، stack trace، log و diagnostics و ابزارهای IDE را یاد می‌گیرید.",
        ["JUnit 5: رفتار موردنظر و حالت‌های مرزی آن را به یک تست کوچک و قابل تکرار تبدیل کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "JUnit 5: تست باید مستقل، سریع و معین باشد و نام آن رفتار را توصیف کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای یک تابع کوچک دو تست موفق و یک تست خطا بنویسید و stack trace خطا را تحلیل کنید."],
        "import org.junit.jupiter.api.Test\nimport kotlin.test.assertEquals\n\nclass CalculatorTest {\n    @Test\n    fun addsNumbers() {\n        assertEquals(5, 2 + 3)\n    }\n}\n// Kotlin lesson 826: JUnit 5",
        "خروجی نمونه:\nتست addsNumbers اجرا و موفق می‌شود.\nنکته: برای اجرا وابستگی JUnit 5 را به پروژه اضافه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و تست را همراه با رفع خطا نگه دارید تا از بازگشت آن جلوگیری شود.",
        "kotlin");

    add(827,
        "Test Fixtures",
        "این درس به موضوع «Test Fixtures» در بخش تست و اشکال‌زدایی می‌پردازد. انواع تست، تست واحد و یکپارچگی و functional و E2E، kotlin.test، assertها، JUnit 4/5، fixture، تست پارامتری، Mocking و MockK، پوشش تست، دیباگ، breakpointها، stack trace، log و diagnostics و ابزارهای IDE را یاد می‌گیرید.",
        ["Test Fixtures: رفتار موردنظر و حالت‌های مرزی آن را به یک تست کوچک و قابل تکرار تبدیل کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Test Fixtures: تست باید مستقل، سریع و معین باشد و نام آن رفتار را توصیف کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای یک تابع کوچک دو تست موفق و یک تست خطا بنویسید و stack trace خطا را تحلیل کنید."],
        "import kotlin.test.*\n\nclass UserRepository {\n    private val users = mutableListOf<String>()\n    fun add(name: String) { users.add(name) }\n    fun all(): List<String> = users.toList()\n    fun clear() { users.clear() }\n}\n\nclass UserRepositoryTest {\n    private lateinit var repository: UserRepository\n\n    @BeforeTest\n    fun setUp() {\n        repository = UserRepository()\n        repository.add(\"Sara\")\n    }\n\n    @AfterTest\n    fun tearDown() {\n        repository.clear()\n    }\n\n    @Test\n    fun containsFixtureUser() {\n        assertEquals(listOf(\"Sara\"), repository.all())\n        println(\"fixture test passed\")\n    }\n}\n// Kotlin lesson 827: Test Fixtures",
        "fixture test passed\nنکته: مثال درس «Test Fixtures» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و تست را همراه با رفع خطا نگه دارید تا از بازگشت آن جلوگیری شود.",
        "kotlin");

    add(828,
        "Parameterized Tests",
        "این درس به موضوع «Parameterized Tests» در بخش تست و اشکال‌زدایی می‌پردازد. انواع تست، تست واحد و یکپارچگی و functional و E2E، kotlin.test، assertها، JUnit 4/5، fixture، تست پارامتری، Mocking و MockK، پوشش تست، دیباگ، breakpointها، stack trace، log و diagnostics و ابزارهای IDE را یاد می‌گیرید.",
        ["Parameterized Tests: رفتار موردنظر و حالت‌های مرزی آن را به یک تست کوچک و قابل تکرار تبدیل کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Parameterized Tests: تست باید مستقل، سریع و معین باشد و نام آن رفتار را توصیف کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای یک تابع کوچک دو تست موفق و یک تست خطا بنویسید و stack trace خطا را تحلیل کنید."],
        "import org.junit.jupiter.params.ParameterizedTest\nimport org.junit.jupiter.params.provider.ValueSource\nimport kotlin.test.assertTrue\n\nclass EvenTest {\n    @ParameterizedTest\n    @ValueSource(ints = [2, 4, 6])\n    fun evenNumbers(value: Int) {\n        assertTrue(value % 2 == 0)\n    }\n}\n// Kotlin lesson 828: Parameterized Tests",
        "خروجی نمونه:\nسه تست پارامتری اجرا و موفق می‌شوند.\nنکته: خروجی نمونهٔ درس «Parameterized Tests» را با کد مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و تست را همراه با رفع خطا نگه دارید تا از بازگشت آن جلوگیری شود.",
        "kotlin");

    add(829,
        "Mocking",
        "این درس به موضوع «Mocking» در بخش تست و اشکال‌زدایی می‌پردازد. انواع تست، تست واحد و یکپارچگی و functional و E2E، kotlin.test، assertها، JUnit 4/5، fixture، تست پارامتری، Mocking و MockK، پوشش تست، دیباگ، breakpointها، stack trace، log و diagnostics و ابزارهای IDE را یاد می‌گیرید.",
        ["Mocking: رفتار موردنظر و حالت‌های مرزی آن را به یک تست کوچک و قابل تکرار تبدیل کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Mocking: تست باید مستقل، سریع و معین باشد و نام آن رفتار را توصیف کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای یک تابع کوچک دو تست موفق و یک تست خطا بنویسید و stack trace خطا را تحلیل کنید."],
        "import io.mockk.every\nimport io.mockk.mockk\nimport io.mockk.verify\nimport kotlin.test.Test\nimport kotlin.test.assertEquals\n\ninterface PaymentGateway {\n    fun charge(amount: Int): Boolean\n}\n\nclass Checkout(private val gateway: PaymentGateway) {\n    fun pay(amount: Int): String = if (gateway.charge(amount)) \"paid\" else \"failed\"\n}\n\nclass CheckoutTest {\n    @Test\n    fun chargesThroughGateway() {\n        val gateway = mockk<PaymentGateway>()\n        every { gateway.charge(100) } returns true\n\n        val checkout = Checkout(gateway)\n        assertEquals(\"paid\", checkout.pay(100))\n        verify(exactly = 1) { gateway.charge(100) }\n        println(\"mock verification passed\")\n    }\n}\n// Kotlin lesson 829: Mocking",
        "mock verification passed\nنکته: مثال درس «Mocking» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و تست را همراه با رفع خطا نگه دارید تا از بازگشت آن جلوگیری شود.",
        "kotlin");

    add(830,
        "MockK",
        "این درس به موضوع «MockK» در بخش تست و اشکال‌زدایی می‌پردازد. انواع تست، تست واحد و یکپارچگی و functional و E2E، kotlin.test، assertها، JUnit 4/5، fixture، تست پارامتری، Mocking و MockK، پوشش تست، دیباگ، breakpointها، stack trace، log و diagnostics و ابزارهای IDE را یاد می‌گیرید.",
        ["MockK: رفتار موردنظر و حالت‌های مرزی آن را به یک تست کوچک و قابل تکرار تبدیل کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "MockK: تست باید مستقل، سریع و معین باشد و نام آن رفتار را توصیف کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای یک تابع کوچک دو تست موفق و یک تست خطا بنویسید و stack trace خطا را تحلیل کنید."],
        "import io.mockk.every\nimport io.mockk.mockk\n\ninterface Repository { fun load(): String }\n\nfun main() {\n    val repository = mockk<Repository>()\n    every { repository.load() } returns \"داده\"\n    println(repository.load())\n}\n// Kotlin lesson 830: MockK",
        "خروجی نمونه:\nداده\nنکته: برای اجرا وابستگی MockK را به پروژه اضافه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و تست را همراه با رفع خطا نگه دارید تا از بازگشت آن جلوگیری شود.",
        "kotlin");

    add(831,
        "Test Coverage",
        "این درس به موضوع «Test Coverage» در بخش تست و اشکال‌زدایی می‌پردازد. انواع تست، تست واحد و یکپارچگی و functional و E2E، kotlin.test، assertها، JUnit 4/5، fixture، تست پارامتری، Mocking و MockK، پوشش تست، دیباگ، breakpointها، stack trace، log و diagnostics و ابزارهای IDE را یاد می‌گیرید.",
        ["Test Coverage: رفتار موردنظر و حالت‌های مرزی آن را به یک تست کوچک و قابل تکرار تبدیل کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Test Coverage: تست باید مستقل، سریع و معین باشد و نام آن رفتار را توصیف کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای یک تابع کوچک دو تست موفق و یک تست خطا بنویسید و stack trace خطا را تحلیل کنید."],
        "./gradlew test\n./gradlew jacocoTestReport\n# Kotlin lesson 831: Test Coverage",
        "خروجی نمونه:\nگزارش پوشش تست تولید می‌شود.\nنکته: خروجی نمونهٔ درس «Test Coverage» را با کد مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و تست را همراه با رفع خطا نگه دارید تا از بازگشت آن جلوگیری شود.",
        "bash");

    add(832,
        "Debugging Kotlin",
        "این درس به موضوع «Debugging Kotlin» در بخش تست و اشکال‌زدایی می‌پردازد. انواع تست، تست واحد و یکپارچگی و functional و E2E، kotlin.test، assertها، JUnit 4/5، fixture، تست پارامتری، Mocking و MockK، پوشش تست، دیباگ، breakpointها، stack trace، log و diagnostics و ابزارهای IDE را یاد می‌گیرید.",
        ["Debugging Kotlin: رفتار موردنظر و حالت‌های مرزی آن را به یک تست کوچک و قابل تکرار تبدیل کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Debugging Kotlin: تست باید مستقل، سریع و معین باشد و نام آن رفتار را توصیف کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای یک تابع کوچک دو تست موفق و یک تست خطا بنویسید و stack trace خطا را تحلیل کنید."],
        "fun parseAge(text: String): Int {\n    return text.trim().toIntOrNull()\n        ?: throw IllegalArgumentException(\"Invalid age: $text\")\n}\n\nfun main() {\n    try {\n        println(parseAge(\"25\"))\n        println(parseAge(\"abc\"))\n    } catch (e: IllegalArgumentException) {\n        println(\"Debug: \" + e.message)\n    }\n}\n// Kotlin lesson 832: Debugging Kotlin",
        "25\nDebug: Invalid age: abc\nنکته: مثال درس «Debugging Kotlin» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و تست را همراه با رفع خطا نگه دارید تا از بازگشت آن جلوگیری شود.",
        "kotlin");

    add(833,
        "Breakpoints",
        "این درس به موضوع «Breakpoints» در بخش تست و اشکال‌زدایی می‌پردازد. انواع تست، تست واحد و یکپارچگی و functional و E2E، kotlin.test، assertها، JUnit 4/5، fixture، تست پارامتری، Mocking و MockK، پوشش تست، دیباگ، breakpointها، stack trace، log و diagnostics و ابزارهای IDE را یاد می‌گیرید.",
        ["Breakpoints: رفتار موردنظر و حالت‌های مرزی آن را به یک تست کوچک و قابل تکرار تبدیل کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Breakpoints: تست باید مستقل، سریع و معین باشد و نام آن رفتار را توصیف کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای یک تابع کوچک دو تست موفق و یک تست خطا بنویسید و stack trace خطا را تحلیل کنید."],
        "fun main() {\n    var total = 0\n    for (i in 1..5) {\n        total += i * i\n    }\n    println(total)\n}\n// Kotlin lesson 833: Breakpoints",
        "55\nنکته: مثال درس «Breakpoints» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و تست را همراه با رفع خطا نگه دارید تا از بازگشت آن جلوگیری شود.",
        "kotlin");

    add(834,
        "Stack Trace Analysis",
        "این درس به موضوع «Stack Trace Analysis» در بخش تست و اشکال‌زدایی می‌پردازد. انواع تست، تست واحد و یکپارچگی و functional و E2E، kotlin.test، assertها، JUnit 4/5، fixture، تست پارامتری، Mocking و MockK، پوشش تست، دیباگ، breakpointها، stack trace، log و diagnostics و ابزارهای IDE را یاد می‌گیرید.",
        ["Stack Trace Analysis: رفتار موردنظر و حالت‌های مرزی آن را به یک تست کوچک و قابل تکرار تبدیل کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Stack Trace Analysis: تست باید مستقل، سریع و معین باشد و نام آن رفتار را توصیف کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای یک تابع کوچک دو تست موفق و یک تست خطا بنویسید و stack trace خطا را تحلیل کنید."],
        "fun first(): Nothing = second()\nfun second(): Nothing = error(\"خطا\")\n\nfun main() {\n    try {\n        first()\n    } catch (e: IllegalStateException) {\n        e.stackTrace.take(3).forEach { println(it.methodName) }\n    }\n}\n// Kotlin lesson 834: Stack Trace Analysis",
        "خروجی نمونه:\nsecond\nfirst\nmain\nنکته: خروجی نمونهٔ درس «Stack Trace Analysis» را با کد مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و تست را همراه با رفع خطا نگه دارید تا از بازگشت آن جلوگیری شود.",
        "kotlin");

    add(835,
        "Logging and Diagnostics",
        "این درس به موضوع «Logging and Diagnostics» در بخش تست و اشکال‌زدایی می‌پردازد. انواع تست، تست واحد و یکپارچگی و functional و E2E، kotlin.test، assertها، JUnit 4/5، fixture، تست پارامتری، Mocking و MockK، پوشش تست، دیباگ، breakpointها، stack trace، log و diagnostics و ابزارهای IDE را یاد می‌گیرید.",
        ["Logging and Diagnostics: رفتار موردنظر و حالت‌های مرزی آن را به یک تست کوچک و قابل تکرار تبدیل کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Logging and Diagnostics: تست باید مستقل، سریع و معین باشد و نام آن رفتار را توصیف کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای یک تابع کوچک دو تست موفق و یک تست خطا بنویسید و stack trace خطا را تحلیل کنید."],
        "fun main() {\n    val userId = 42\n    println(\"[INFO] ورود کاربر $userId\")\n    println(\"[ERROR] نمونهٔ پیام خطا\")\n}\n// Kotlin lesson 835: Logging and Diagnostics",
        "خروجی نمونه:\n[INFO] ورود کاربر 42\n[ERROR] نمونهٔ پیام خطا\nنکته: خروجی نمونهٔ درس «Logging and Diagnostics» را با کد مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و تست را همراه با رفع خطا نگه دارید تا از بازگشت آن جلوگیری شود.",
        "kotlin");

})();
