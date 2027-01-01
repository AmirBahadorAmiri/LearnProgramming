(function () {
    const add = kotlinGroup("52. Kotlin Practical Projects");

    add(1091,
        "Hello World Application",
        "این درس به موضوع «Hello World Application» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Hello World Application: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Hello World Application: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "fun main() {\n    val name = \"دنیا\"\n    println(\"سلام $name!\")\n}\n// Kotlin lesson 1091: Hello World Application",
        "خروجی نمونه:\nسلام دنیا!\nنکته: خروجی نمونهٔ درس «Hello World Application» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1092,
        "Command-Line Calculator",
        "این درس به موضوع «Command-Line Calculator» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Command-Line Calculator: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Command-Line Calculator: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "fun calculate(a: Double, op: String, b: Double): Double? = when (op) {\n    \"+\" -> a + b\n    \"-\" -> a - b\n    \"*\" -> a * b\n    \"/\" -> if (b == 0.0) null else a / b\n    else -> null\n}\n\nfun main() {\n    println(calculate(12.0, \"/\", 4.0))\n    println(calculate(5.0, \"/\", 0.0))\n}\n// Kotlin lesson 1092: Command-Line Calculator",
        "خروجی نمونه:\n3.0\nnull\nنکته: خروجی نمونهٔ درس «Command-Line Calculator» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1093,
        "Number Guessing Game",
        "این درس به موضوع «Number Guessing Game» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Number Guessing Game: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Number Guessing Game: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "fun play(secret: Int, guesses: List<Int>): String {\n    for ((index, guess) in guesses.withIndex()) {\n        if (guess == secret) return \"پیدا شد در تلاش ${index + 1}\"\n    }\n    return \"پیدا نشد\"\n}\n\nfun main() {\n    println(play(7, listOf(3, 9, 7)))\n}\n// Kotlin lesson 1093: Number Guessing Game",
        "خروجی نمونه:\nپیدا شد در تلاش 3\nنکته: خروجی نمونهٔ درس «Number Guessing Game» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1094,
        "Unit Converter",
        "این درس به موضوع «Unit Converter» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Unit Converter: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Unit Converter: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "fun kmToMiles(km: Double): Double = km * 0.621371\nfun celsiusToFahrenheit(celsius: Double): Double = celsius * 9 / 5 + 32\n\nfun main() {\n    println(\"%.2f\".format(kmToMiles(5.0)))\n    println(\"%.1f\".format(celsiusToFahrenheit(25.0)))\n}\n// Kotlin lesson 1094: Unit Converter",
        "خروجی نمونه:\n3.11\n77.0\nنکته: خروجی نمونهٔ درس «Unit Converter» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1095,
        "Currency Converter",
        "این درس به موضوع «Currency Converter» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Currency Converter: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Currency Converter: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "fun convert(amount: Double, rate: Double): Double = amount * rate\n\nfun main() {\n    println(\"%.0f\".format(convert(100000.0, 0.000025)))\n}\n// Kotlin lesson 1095: Currency Converter",
        "خروجی نمونه:\n3\nنکته: خروجی نمونهٔ درس «Currency Converter» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1096,
        "Random Password Generator",
        "این درس به موضوع «Random Password Generator» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Random Password Generator: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Random Password Generator: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "import kotlin.random.Random\n\nfun generatePassword(length: Int, random: Random): String {\n    val letters = \"ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz\"\n    val digits = \"23456789\"\n    val all = letters + digits + \"!@#\"\n    return digits[random.nextInt(digits.length)] +\n        List(length - 1) { all[random.nextInt(all.length)] }.joinToString(\"\")\n}\n\nfun main() {\n    val password = generatePassword(12, Random(7))\n    println(\"طول گذرواژه: ${password.length}\")\n    println(\"دارای رقم: ${password.any { it.isDigit() }}\")\n}\n// Kotlin lesson 1096: Random Password Generator",
        "خروجی نمونه:\nطول گذرواژه: 12\nدارای رقم: true\nنکته: خروجی نمونهٔ درس «Random Password Generator» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1097,
        "To-Do List Application",
        "این درس به موضوع «To-Do List Application» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["To-Do List Application: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "To-Do List Application: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "data class Todo(val id: Int, val title: String, var done: Boolean = false)\n\nclass TodoList {\n    private val items = mutableListOf<Todo>()\n    fun add(id: Int, title: String) { items.add(Todo(id, title)) }\n    fun complete(id: Int) { items.find { it.id == id }?.done = true }\n    fun pending(): List<Todo> = items.filterNot { it.done }\n}\n\nfun main() {\n    val list = TodoList()\n    list.add(1, \"خواندن Kotlin\")\n    list.add(2, \"تمرین حلقه\")\n    list.complete(1)\n    println(list.pending())\n}\n// Kotlin lesson 1097: To-Do List Application",
        "خروجی نمونه:\n[Todo(id=2, title=تمرین حلقه, done=false)]\nنکته: خروجی نمونهٔ درس «To-Do List Application» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1098,
        "Notes Application",
        "این درس به موضوع «Notes Application» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Notes Application: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Notes Application: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "data class Note(val title: String, val content: String)\n\nclass NoteBook {\n    private val notes = mutableListOf<Note>()\n    fun add(note: Note) { notes.add(note) }\n    fun search(query: String) = notes.filter { query in it.title || query in it.content }\n}\n\nfun main() {\n    val book = NoteBook()\n    book.add(Note(\"خرید\", \"نان و شیر\"))\n    book.add(Note(\"کار\", \"ارسال گزارش\"))\n    println(book.search(\"گزارش\"))\n}\n// Kotlin lesson 1098: Notes Application",
        "خروجی نمونه:\n[Note(title=کار, content=ارسال گزارش)]\nنکته: خروجی نمونهٔ درس «Notes Application» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1099,
        "Contact Management System",
        "این درس به موضوع «Contact Management System» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Contact Management System: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Contact Management System: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "data class Contact(val name: String, val phone: String)\n\nclass Contacts {\n    private val items = mutableListOf<Contact>()\n    fun add(contact: Contact) { items.add(contact) }\n    fun findByName(prefix: String) = items.filter { it.name.startsWith(prefix) }\n}\n\nfun main() {\n    val contacts = Contacts()\n    contacts.add(Contact(\"سارا\", \"09120000001\"))\n    contacts.add(Contact(\"سعید\", \"09120000002\"))\n    println(contacts.findByName(\"س\").map { it.name })\n}\n// Kotlin lesson 1099: Contact Management System",
        "خروجی نمونه:\n[سارا, سعید]\nنکته: خروجی نمونهٔ درس «Contact Management System» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1100,
        "Student Management System",
        "این درس به موضوع «Student Management System» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Student Management System: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Student Management System: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "data class Student(val id: Int, val name: String, val grade: Double)\n\nfun averageGrade(students: List<Student>): Double = students.map { it.grade }.average()\n\nfun main() {\n    val students = listOf(Student(1, \"علی\", 18.0), Student(2, \"سارا\", 20.0))\n    println(\"میانگین: ${averageGrade(students)}\")\n}\n// Kotlin lesson 1100: Student Management System",
        "خروجی نمونه:\nمیانگین: 19.0\nنکته: خروجی نمونهٔ درس «Student Management System» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1101,
        "Library Management System",
        "این درس به موضوع «Library Management System» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Library Management System: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Library Management System: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "data class Book(val id: Int, val title: String, var available: Boolean = true)\n\nclass Library {\n    private val books = mutableListOf<Book>()\n    fun add(book: Book) { books.add(book) }\n    fun borrow(id: Int): Boolean {\n        val book = books.find { it.id == id } ?: return false\n        if (!book.available) return false\n        book.available = false\n        return true\n    }\n}\n\nfun main() {\n    val library = Library()\n    library.add(Book(1, \"کلیله و دمنه\"))\n    println(library.borrow(1))\n    println(library.borrow(1))\n}\n// Kotlin lesson 1101: Library Management System",
        "خروجی نمونه:\ntrue\nfalse\nنکته: خروجی نمونهٔ درس «Library Management System» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1102,
        "Inventory Management System",
        "این درس به موضوع «Inventory Management System» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Inventory Management System: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Inventory Management System: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "data class Item(val sku: String, var quantity: Int)\n\nclass Inventory {\n    private val items = mutableMapOf<String, Item>()\n    fun receive(sku: String, amount: Int) {\n        val item = items.getOrPut(sku) { Item(sku, 0) }\n        item.quantity += amount\n    }\n    fun count(sku: String): Int = items[sku]?.quantity ?: 0\n}\n\nfun main() {\n    val inventory = Inventory()\n    inventory.receive(\"A-1\", 5)\n    inventory.receive(\"A-1\", 3)\n    println(inventory.count(\"A-1\"))\n}\n// Kotlin lesson 1102: Inventory Management System",
        "خروجی نمونه:\n8\nنکته: خروجی نمونهٔ درس «Inventory Management System» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1103,
        "Expense Tracker",
        "این درس به موضوع «Expense Tracker» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Expense Tracker: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Expense Tracker: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "data class Expense(val category: String, val amount: Int)\n\nfun main() {\n    val expenses = listOf(Expense(\"خوراک\", 120), Expense(\"حمل‌ونقل\", 45), Expense(\"خوراک\", 80))\n    val byCategory = expenses.groupBy { it.category }.mapValues { entry -> entry.value.sumOf { it.amount } }\n    println(byCategory)\n}\n// Kotlin lesson 1103: Expense Tracker",
        "خروجی نمونه:\n{خوراک=200, حمل‌ونقل=45}\nنکته: خروجی نمونهٔ درس «Expense Tracker» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1104,
        "Personal Budget Manager",
        "این درس به موضوع «Personal Budget Manager» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Personal Budget Manager: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Personal Budget Manager: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "fun budgetStatus(income: Int, expenses: List<Int>): String {\n    val spent = expenses.sum()\n    return when {\n        spent > income -> \"کسری: ${spent - income}\"\n        spent == income -> \"بی‌مانده\"\n        else -> \"پس‌انداز: ${income - spent}\"\n    }\n}\n\nfun main() {\n    println(budgetStatus(1000, listOf(300, 250)))\n}\n// Kotlin lesson 1104: Personal Budget Manager",
        "خروجی نمونه:\nپس‌انداز: 450\nنکته: خروجی نمونهٔ درس «Personal Budget Manager» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1105,
        "File Manager",
        "این درس به موضوع «File Manager» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["File Manager: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "File Manager: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "import java.io.File\n\nfun listTextFiles(dir: File): List<String> =\n    dir.listFiles().orEmpty().filter { it.isFile && it.extension == \"txt\" }.map { it.name }.sorted()\n\nfun main() {\n    val dir = createTempDir()\n    File(dir, \"a.txt\").writeText(\"الف\")\n    File(dir, \"b.md\").writeText(\"ب\")\n    println(listTextFiles(dir))\n    dir.deleteRecursively()\n}\n// Kotlin lesson 1105: File Manager",
        "خروجی نمونه:\n[a.txt]\nنکته: خروجی نمونهٔ درس «File Manager» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1106,
        "JSON Parser",
        "این درس به موضوع «JSON Parser» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["JSON Parser: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "JSON Parser: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "fun parseFlatObject(json: String): Map<String, String> {\n    val body = json.trim().removePrefix(\"{\").removeSuffix(\"}\").trim()\n    if (body.isEmpty()) return emptyMap()\n    return body.split(\",\").associate { part ->\n        val key = part.substringBefore(\":\").trim().trim('\"')\n        val value = part.substringAfter(\":\").trim().trim('\"')\n        key to value\n    }\n}\n\nfun main() {\n    println(parseFlatObject(\"\"\"{\"name\":\"سارا\",\"city\":\"شیراز\"}\"\"\"))\n}\n// Kotlin lesson 1106: JSON Parser",
        "خروجی نمونه:\n{name=سارا, city=شیراز}\nنکته: این پارسر ساده فقط شیء تخت را پشتیبانی می‌کند؛ برای JSON کامل از کتابخانه استفاده کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1107,
        "REST API Client",
        "این درس به موضوع «REST API Client» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["REST API Client: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "REST API Client: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "data class ApiResult(val ok: Boolean, val body: String)\n\nfun parseResponse(status: Int, body: String): ApiResult =\n    ApiResult(status in 200..299, if (status in 200..299) body else \"خطای سرور\")\n\nfun main() {\n    println(parseResponse(200, \"\"\"{\"ok\":true}\"\"\"))\n    println(parseResponse(500, \"\"))\n}\n// Kotlin lesson 1107: REST API Client",
        "خروجی نمونه:\nApiResult(ok=true, body={\"ok\":true})\nApiResult(ok=false, body=خطای سرور)\nنکته: خروجی نمونهٔ درس «REST API Client» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1108,
        "Weather Application",
        "این درس به موضوع «Weather Application» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Weather Application: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Weather Application: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "data class Weather(val city: String, val temperature: Int, val description: String)\n\nfun main() {\n    val weather = Weather(\"تهران\", 27, \"آفتابی\")\n    println(\"${weather.city}: ${weather.temperature} درجه، ${weather.description}\")\n}\n// Kotlin lesson 1108: Weather Application",
        "خروجی نمونه:\nتهران: 27 درجه، آفتابی\nنکته: خروجی نمونهٔ درس «Weather Application» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1109,
        "Blog Backend",
        "این درس به موضوع «Blog Backend» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Blog Backend: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Blog Backend: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "data class Post(val id: Int, val title: String, val published: Boolean = false)\n\nclass PostService {\n    private val posts = mutableListOf<Post>()\n    fun create(title: String): Post = Post(posts.size + 1, title).also { posts.add(it) }\n    fun publish(id: Int): Boolean {\n        val post = posts.find { it.id == id } ?: return false\n        posts[posts.indexOf(post)] = post.copy(published = true)\n        return true\n    }\n    fun publicPosts() = posts.filter { it.published }\n}\n\nfun main() {\n    val service = PostService()\n    val post = service.create(\"معرفی Kotlin\")\n    service.publish(post.id)\n    println(service.publicPosts())\n}\n// Kotlin lesson 1109: Blog Backend",
        "خروجی نمونه:\n[Post(id=1, title=معرفی Kotlin, published=true)]\nنکته: خروجی نمونهٔ درس «Blog Backend» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1110,
        "Authentication API",
        "این درس به موضوع «Authentication API» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Authentication API: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Authentication API: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "fun signIn(username: String, password: String): String? {\n    val users = mapOf(\"sara\" to \"secret123\")\n    return if (users[username] == password) \"token-${username.hashCode()}\" else null\n}\n\nfun main() {\n    println(signIn(\"sara\", \"secret123\") != null)\n    println(signIn(\"sara\", \"wrong\"))\n}\n// Kotlin lesson 1110: Authentication API",
        "خروجی نمونه:\ntrue\nnull\nنکته: خروجی نمونهٔ درس «Authentication API» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1111,
        "Chat Application",
        "این درس به موضوع «Chat Application» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Chat Application: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Chat Application: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "data class Message(val sender: String, val text: String)\n\nfun main() {\n    val chat = mutableListOf<Message>()\n    chat.add(Message(\"سارا\", \"سلام\"))\n    chat.add(Message(\"علی\", \"سلام سارا\"))\n    chat.forEach { println(\"${it.sender}: ${it.text}\") }\n}\n// Kotlin lesson 1111: Chat Application",
        "خروجی نمونه:\nسارا: سلام\nعلی: سلام سارا\nنکته: خروجی نمونهٔ درس «Chat Application» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1112,
        "Real-Time Notification System",
        "این درس به موضوع «Real-Time Notification System» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Real-Time Notification System: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Real-Time Notification System: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "data class Notification(val id: Int, val text: String, var read: Boolean = false)\n\nclass NotificationCenter {\n    private val items = mutableListOf<Notification>()\n    fun push(text: String) { items.add(Notification(items.size + 1, text)) }\n    fun unread() = items.filterNot { it.read }\n    fun markRead(id: Int) { items.find { it.id == id }?.read = true }\n}\n\nfun main() {\n    val center = NotificationCenter()\n    center.push(\"پیام جدید\")\n    center.push(\"سفارش ارسال شد\")\n    center.markRead(1)\n    println(center.unread())\n}\n// Kotlin lesson 1112: Real-Time Notification System",
        "خروجی نمونه:\n[Notification(id=2, text=سفارش ارسال شد, read=false)]\nنکته: خروجی نمونهٔ درس «Real-Time Notification System» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1113,
        "Android Calculator",
        "این درس به موضوع «Android Calculator» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Android Calculator: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Android Calculator: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "// در Activity یا ViewModel اندروید:\nfun evaluate(input: String): String {\n    val parts = input.split(\"+\")\n    return if (parts.size == 2) {\n        val a = parts[0].trim().toIntOrNull()\n        val b = parts[1].trim().toIntOrNull()\n        if (a != null && b != null) (a + b).toString() else \"ورودی نامعتبر\"\n    } else \"ورودی نامعتبر\"\n}\n\nfun main() {\n    println(evaluate(\"12 + 8\"))\n}\n// Kotlin lesson 1113: Android Calculator",
        "خروجی نمونه:\n20\nنکته: رابط کاربری این ماشین‌حساب در Android با Button و TextView ساخته می‌شود.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1114,
        "Android Notes Application",
        "این درس به موضوع «Android Notes Application» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Android Notes Application: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Android Notes Application: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "data class Note(val title: String, val content: String)\n\nclass NoteBook {\n    private val notes = mutableListOf<Note>()\n    fun add(note: Note) { notes.add(note) }\n    fun search(query: String) = notes.filter { query in it.title || query in it.content }\n}\n\nfun main() {\n    val book = NoteBook()\n    book.add(Note(\"خرید\", \"نان و شیر\"))\n    book.add(Note(\"کار\", \"ارسال گزارش\"))\n    println(book.search(\"گزارش\"))\n}\n// Kotlin lesson 1114: Android Notes Application",
        "خروجی نمونه:\n[Note(title=کار, content=ارسال گزارش)]\nنکته: خروجی نمونهٔ درس «Android Notes Application» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1115,
        "Android To-Do Application",
        "این درس به موضوع «Android To-Do Application» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Android To-Do Application: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Android To-Do Application: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "data class Task(val title: String, var done: Boolean = false)\n\nfun main() {\n    val tasks = mutableListOf(Task(\"خرید\"), Task(\"ورزش\"))\n    tasks[0].done = true\n    println(\"باقی‌مانده: ${tasks.count { !it.done }}\")\n}\n// Kotlin lesson 1115: Android To-Do Application",
        "خروجی نمونه:\nباقی‌مانده: 1\nنکته: خروجی نمونهٔ درس «Android To-Do Application» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1116,
        "Android Expense Tracker",
        "این درس به موضوع «Android Expense Tracker» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Android Expense Tracker: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Android Expense Tracker: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "data class Expense(val category: String, val amount: Int)\n\nfun main() {\n    val expenses = listOf(Expense(\"خوراک\", 120), Expense(\"حمل‌ونقل\", 45), Expense(\"خوراک\", 80))\n    val byCategory = expenses.groupBy { it.category }.mapValues { entry -> entry.value.sumOf { it.amount } }\n    println(byCategory)\n}\n// Kotlin lesson 1116: Android Expense Tracker",
        "خروجی نمونه:\n{خوراک=200, حمل‌ونقل=45}\nنکته: خروجی نمونهٔ درس «Android Expense Tracker» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1117,
        "Android Inventory Application",
        "این درس به موضوع «Android Inventory Application» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Android Inventory Application: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Android Inventory Application: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "data class Product(val name: String, val stock: Int)\n\nfun lowStock(products: List<Product>, threshold: Int = 3): List<String> =\n    products.filter { it.stock < threshold }.map { it.name }\n\nfun main() {\n    val products = listOf(Product(\"کاغذ\", 2), Product(\"خودکار\", 10))\n    println(lowStock(products))\n}\n// Kotlin lesson 1117: Android Inventory Application",
        "خروجی نمونه:\n[کاغذ]\nنکته: خروجی نمونهٔ درس «Android Inventory Application» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1118,
        "Android Offline Dictionary",
        "این درس به موضوع «Android Offline Dictionary» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Android Offline Dictionary: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Android Offline Dictionary: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "val dictionary = mapOf(\"book\" to \"کتاب\", \"pen\" to \"خودکار\")\n\nfun translate(word: String): String = dictionary[word.lowercase()] ?: \"پیدا نشد\"\n\nfun main() {\n    println(translate(\"Book\"))\n    println(translate(\"table\"))\n}\n// Kotlin lesson 1118: Android Offline Dictionary",
        "خروجی نمونه:\nکتاب\nپیدا نشد\nنکته: در اندروید این نگاشت می‌تواند از Room یا فایل محلی بارگذاری شود.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1119,
        "Android REST API Application",
        "این درس به موضوع «Android REST API Application» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Android REST API Application: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Android REST API Application: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "data class UserDto(val id: Int, val name: String)\n\nfun toDisplayName(dto: UserDto): String = \"#${dto.id} ${dto.name}\"\n\nfun main() {\n    println(toDisplayName(UserDto(1, \"سارا\")))\n}\n// Kotlin lesson 1119: Android REST API Application",
        "خروجی نمونه:\n#1 سارا\nنکته: دریافت واقعی داده با Retrofit یا Ktor Client و در ViewModel انجام می‌شود.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1120,
        "Room Database Application",
        "این درس به موضوع «Room Database Application» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Room Database Application: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Room Database Application: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "// @Entity data class Task(@PrimaryKey val id: Int, val title: String)\n// @Dao interface TaskDao { @Query(\"SELECT * FROM Task\") fun all(): List<Task> }\n// @Database(entities = [Task::class], version = 1) abstract class AppDatabase : RoomDatabase()\nfun main() {\n    println(\"Room پایگاه دادهٔ محلی اندروید را مدیریت می‌کند\")\n}\n// Kotlin lesson 1120: Room Database Application",
        "خروجی نمونه:\nRoom پایگاه دادهٔ محلی اندروید را مدیریت می‌کند\nنکته: برای اجرا وابستگی Room و KSP لازم است.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1121,
        "Jetpack Compose Dashboard",
        "این درس به موضوع «Jetpack Compose Dashboard» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Jetpack Compose Dashboard: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Jetpack Compose Dashboard: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "data class DashboardState(val title: String, val count: Int)\n\nfun main() {\n    val state = DashboardState(\"فروش امروز\", 42)\n    println(\"${state.title}: ${state.count}\")\n}\n// Kotlin lesson 1121: Jetpack Compose Dashboard",
        "خروجی نمونه:\nفروش امروز: 42\nنکته: در Compose این وضعیت با StateFlow و collectAsStateWithLifecycle نمایش داده می‌شود.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1122,
        "Jetpack Compose Shopping List",
        "این درس به موضوع «Jetpack Compose Shopping List» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Jetpack Compose Shopping List: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Jetpack Compose Shopping List: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "data class ShoppingItem(val name: String, val bought: Boolean = false)\n\nfun main() {\n    val items = listOf(ShoppingItem(\"نان\"), ShoppingItem(\"شیر\", true))\n    println(\"مانده: ${items.filterNot { it.bought }.map { it.name }}\")\n}\n// Kotlin lesson 1122: Jetpack Compose Shopping List",
        "خروجی نمونه:\nمانده: [نان]\nنکته: خروجی نمونهٔ درس «Jetpack Compose Shopping List» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1123,
        "Kotlin Multiplatform Notes App",
        "این درس به موضوع «Kotlin Multiplatform Notes App» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Kotlin Multiplatform Notes App: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Multiplatform Notes App: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "// commonMain\ndata class Note(val id: Int, val title: String)\n\nclass NotesRepository {\n    private val notes = mutableListOf<Note>()\n    fun add(note: Note) { notes.add(note) }\n    fun all(): List<Note> = notes.toList()\n}\n\nfun main() {\n    val repo = NotesRepository()\n    repo.add(Note(1, \"یادداشت مشترک\"))\n    println(repo.all())\n}\n// Kotlin lesson 1123: Kotlin Multiplatform Notes App",
        "خروجی نمونه:\n[Note(id=1, title=یادداشت مشترک)]\nنکته: خروجی نمونهٔ درس «Kotlin Multiplatform Notes App» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

    add(1124,
        "Shared Android and iOS Application",
        "این درس به موضوع «Shared Android and iOS Application» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Shared Android and iOS Application: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Shared Android and iOS Application: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "// shared/src/commonMain → منطق مشترک\n// androidApp/src/main → رابط Android\n// iosApp/iosApp → رابط iOS\necho \"منطق مشترک بین اندروید و iOS به اشتراک گذاشته می‌شود\"\n# Kotlin lesson 1124: Shared Android and iOS Application",
        "خروجی نمونه:\nمنطق مشترک بین اندروید و iOS به اشتراک گذاشته می‌شود\nنکته: خروجی نمونهٔ درس «Shared Android and iOS Application» را با کد مقایسه کنید.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "bash");

    add(1125,
        "Kotlin Backend Application",
        "این درس به موضوع «Kotlin Backend Application» در بخش پروژه‌های کاربردی Kotlin می‌پردازد. پروژه‌های واقعی از برنامه Hello World و ماشین‌حساب و بازی حدس عدد و مبدل واحد و رمزساز تا مدیریت وظیفه و مخاطب و کتابخانه و هزینه، فایل‌منیجر، JSON parser، REST client، وبلاگ و احراز هویت، چت، اپلیکیشن‌های اندروید، Compose، KMP و بک‌اند را می‌سازید.",
        ["Kotlin Backend Application: پروژه موردنظر را به قابلیت‌های کوچک و قابل تست تقسیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Backend Application: ابتدا داده و جریان اصلی برنامه را پیاده کنید و سپس UI و خطاها را کامل نمایید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: پروژه را در نسخه کوچک اجرا کنید، ورودی نامعتبر را تست کنید و خروجی را با نیاز مقایسه نمایید."],
        "data class User(val id: Int, val name: String)\n\nclass UserService {\n    private val users = mutableListOf(User(1, \"سارا\"))\n    fun all(): List<User> = users.toList()\n    fun add(name: String) = users.add(User(users.size + 1, name))\n}\n\nfun main() {\n    val service = UserService()\n    service.add(\"علی\")\n    println(service.all().map { it.name })\n}\n// Kotlin lesson 1125: Kotlin Backend Application",
        "خروجی نمونه:\n[سارا, علی]\nنکته: در محیط واقعی این سرویس با Ktor یا Spring و پایگاه داده ارائه می‌شود.",
        "هر پروژه را کوچک شروع کنید، ورودی و خروجی را مشخص کنید و قبل از افزودن قابلیت جدید آن را تست نمایید.",
        "kotlin");

})();
