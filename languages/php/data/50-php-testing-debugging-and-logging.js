(function () {
    const add = phpGroup("50. PHP Testing, Debugging and Logging");

    add(1231,
        "Introduction to Testing",
        "این درس به موضوع «Introduction to Testing» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Introduction to Testing: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Introduction to Testing: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1231: Introduction to Testing\n$expected = 2 + 2;\necho $expected === 4 ? 'Test passed' : 'Test failed';",
        "خروجی نمونه:\nTest passed\nنکته: نمونهٔ درس «Introduction to Testing» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1232,
        "Unit Testing",
        "این درس به موضوع «Unit Testing» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Unit Testing: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Unit Testing: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1232: Unit Testing\nfunction add(int $a, int $b): int { return $a + $b; }\necho add(2, 3) === 5 ? 'Unit test passed' : 'Unit test failed';",
        "خروجی نمونه:\nUnit test passed\nنکته: نمونهٔ درس «Unit Testing» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1233,
        "Integration Testing",
        "این درس به موضوع «Integration Testing» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Integration Testing: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Integration Testing: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1233: Integration Testing\n$pdo = new PDO('sqlite::memory:');\n$pdo->exec('CREATE TABLE users (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT)');\n$pdo->prepare('INSERT INTO users (name) VALUES (?)')->execute(['Sara']);\necho $pdo->query('SELECT name FROM users')->fetchColumn() === 'Sara' ? 'Integration test passed' : 'Failed';",
        "خروجی نمونه:\nIntegration test passed\nنکته: نمونهٔ درس «Integration Testing» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1234,
        "Functional Testing",
        "این درس به موضوع «Functional Testing» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Functional Testing: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Functional Testing: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1234: Functional Testing\nfunction login(string $user, string $pass): string {\n    return $user === 'admin' && $pass === 'secret' ? 'dashboard' : 'error';\n}\necho login('admin', 'secret') === 'dashboard' ? 'Functional test passed' : 'Failed';",
        "خروجی نمونه:\nFunctional test passed\nنکته: نمونهٔ درس «Functional Testing» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1235,
        "End-to-End Testing",
        "این درس به موضوع «End-to-End Testing» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["End-to-End Testing: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "End-to-End Testing: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1235: End-to-End Testing\n$flow = ['open home', 'submit form', 'see success'];\necho $flow[0] . ' -> ' . $flow[1] . ' -> ' . $flow[2];",
        "خروجی نمونه:\nopen home -> submit form -> see success\nنکته: نمونهٔ درس «End-to-End Testing» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1236,
        "Test-Driven Development",
        "این درس به موضوع «Test-Driven Development» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Test-Driven Development: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Test-Driven Development: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1236: Test-Driven Development\nfunction isEven(int $n): bool { return $n % 2 === 0; }\n$tests = [2 => true, 3 => false];\nforeach ($tests as $input => $expected) {\n    echo isEven($input) === $expected ? 'PASS' : 'FAIL';\n    echo PHP_EOL;\n}",
        "خروجی نمونه:\nPASS\nPASS\nنکته: نمونهٔ درس «Test-Driven Development» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1237,
        "PHPUnit",
        "این درس به موضوع «PHPUnit» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["PHPUnit: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "PHPUnit: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1237: PHPUnit\n// اجرای تست با vendor/bin/phpunit\nuse PHPUnit\\Framework\\TestCase;\nclass MathTest extends TestCase {\n    public function testAdd(): void {\n        $this->assertSame(4, 2 + 2);\n    }\n}",
        "خروجی نمونه:\nکلاس تست PHPUnit با assertSame نتیجه جمع را بررسی می‌کند.\nنکته: نمونهٔ درس «PHPUnit» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1238,
        "PHPUnit Test Cases",
        "این درس به موضوع «PHPUnit Test Cases» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["PHPUnit Test Cases: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "PHPUnit Test Cases: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1238: PHPUnit Test Cases\nuse PHPUnit\\Framework\\TestCase;\nclass StringTest extends TestCase {\n    public function testUpper(): void {\n        $this->assertSame('PHP', strtoupper('php'));\n    }\n}",
        "خروجی نمونه:\nمتد testUpper خروجی strtoupper را با assertSame بررسی می‌کند.\nنکته: نمونهٔ درس «PHPUnit Test Cases» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1239,
        "Assertions",
        "این درس به موضوع «Assertions» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Assertions: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Assertions: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1239: Assertions\n$actual = 10;\n$expected = 10;\nassert($actual === $expected);\necho 'Assertion passed';",
        "خروجی نمونه:\nAssertion passed\nنکته: نمونهٔ درس «Assertions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1240,
        "Data Providers",
        "این درس به موضوع «Data Providers» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Data Providers: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Data Providers: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1240: Data Providers\n$cases = [[2, 4], [3, 9]];\nforeach ($cases as [$number, $square]) {\n    echo ($number ** 2 === $square) ? \"PASS $number\" . PHP_EOL : \"FAIL $number\" . PHP_EOL;\n}",
        "خروجی نمونه:\nPASS 2\nPASS 3\nنکته: نمونهٔ درس «Data Providers» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1241,
        "Test Fixtures",
        "این درس به موضوع «Test Fixtures» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Test Fixtures: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Test Fixtures: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1241: Test Fixtures\n$fixture = ['user' => ['name' => 'Sara', 'age' => 25]];\necho $fixture['user']['name'] . ' fixture ready';",
        "خروجی نمونه:\nSara fixture ready\nنکته: نمونهٔ درس «Test Fixtures» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1242,
        "Mock Objects",
        "این درس به موضوع «Mock Objects» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Mock Objects: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Mock Objects: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1242: Mock Objects\n$mock = new class {\n    public array $calls = [];\n    public function send(string $to): bool { $this->calls[] = $to; return true; }\n};\n$mock->send('user@example.com');\necho count($mock->calls) . ' call recorded';",
        "خروجی نمونه:\n1 call recorded\nنکته: نمونهٔ درس «Mock Objects» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1243,
        "Stubs and Spies",
        "این درس به موضوع «Stubs and Spies» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Stubs and Spies: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Stubs and Spies: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1243: Stubs and Spies\n$spy = new class {\n    public int $count = 0;\n    public function log(string $message): void { $this->count++; }\n};\n$spy->log('one');\n$spy->log('two');\necho $spy->count;",
        "خروجی نمونه:\n2\nنکته: نمونهٔ درس «Stubs and Spies» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1244,
        "Code Coverage",
        "این درس به موضوع «Code Coverage» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Code Coverage: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Code Coverage: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "phpunit --coverage-text\n# PHP lesson 1244: Code Coverage",
        "خروجی نمونه:\nPHPUnit گزارش پوشش کد را تولید می‌کند.\nنکته: نمونهٔ درس «Code Coverage» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "bash");

    add(1245,
        "Pest PHP",
        "این درس به موضوع «Pest PHP» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Pest PHP: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Pest PHP: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "./vendor/bin/pest\n# PHP lesson 1245: Pest PHP",
        "خروجی نمونه:\nتست‌های Pest با سینتکس ساده اجرا می‌شوند.\nنکته: نمونهٔ درس «Pest PHP» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "bash");

    add(1246,
        "API Testing",
        "این درس به موضوع «API Testing» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["API Testing: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "API Testing: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1246: API Testing\n$response = ['status' => 200, 'body' => ['ok' => true]];\necho $response['status'] === 200 && $response['body']['ok'] === true ? 'API test passed' : 'Failed';",
        "خروجی نمونه:\nAPI test passed\nنکته: نمونهٔ درس «API Testing» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1247,
        "Database Testing",
        "این درس به موضوع «Database Testing» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Database Testing: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Database Testing: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1247: Database Testing\n$pdo = new PDO('sqlite::memory:');\n$pdo->exec('CREATE TABLE items (name TEXT)');\n$pdo->exec(\"INSERT INTO items VALUES ('PHP')\");\necho $pdo->query('SELECT COUNT(*) FROM items')->fetchColumn() === 1 ? 'Database test passed' : 'Failed';",
        "خروجی نمونه:\nDatabase test passed\nنکته: نمونهٔ درس «Database Testing» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1248,
        "Debugging PHP Applications",
        "این درس به موضوع «Debugging PHP Applications» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Debugging PHP Applications: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Debugging PHP Applications: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1248: Debugging PHP Applications\n$value = 42;\nvar_dump($value);\necho get_debug_type($value);",
        "خروجی نمونه:\nint(42)\nint\nنکته: نمونهٔ درس «Debugging PHP Applications» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1249,
        "Xdebug",
        "این درس به موضوع «Xdebug» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Xdebug: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Xdebug: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "xdebug.mode = debug\nxdebug.start_with_request = yes\nxdebug.client_port = 9003\n; PHP lesson 1249: Xdebug",
        "خروجی نمونه:\nپیکربندی Xdebug برای فعال‌سازی دیباگ.\nنکته: نمونهٔ درس «Xdebug» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "ini");

    add(1250,
        "Breakpoints",
        "این درس به موضوع «Breakpoints» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Breakpoints: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Breakpoints: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1250: Breakpoints\nfunction calculate(int $a, int $b): int {\n    $result = $a + $b; // breakpoint در دیباگر روی این خط\n    return $result;\n}\necho calculate(2, 3);",
        "خروجی نمونه:\n5\nنکته: نمونهٔ درس «Breakpoints» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1251,
        "Stack Trace Analysis",
        "این درس به موضوع «Stack Trace Analysis» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Stack Trace Analysis: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Stack Trace Analysis: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1251: Stack Trace Analysis\nfunction inner(): void { throw new RuntimeException('boom'); }\nfunction outer(): void { inner(); }\ntry { outer(); } catch (RuntimeException $e) {\n    echo $e->getFile() !== '' && count($e->getTrace()) >= 2 ? 'Stack trace captured' : 'No trace';\n}",
        "خروجی نمونه:\nStack trace captured\nنکته: نمونهٔ درس «Stack Trace Analysis» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1252,
        "Variable Inspection",
        "این درس به موضوع «Variable Inspection» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Variable Inspection: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Variable Inspection: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1252: Variable Inspection\n$user = ['name' => 'Sara', 'age' => 25];\nprint_r($user);",
        "خروجی نمونه:\nArray\n(\n    [name] => Sara\n    [age] => 25\n)\nنکته: نمونهٔ درس «Variable Inspection» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1253,
        "Profiling",
        "این درس به موضوع «Profiling» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Profiling: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Profiling: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1253: Profiling\n$start = hrtime(true);\n$sum = array_sum(range(1, 1000));\n$elapsed = hrtime(true) - $start;\necho $sum . ' computed in a positive number of nanoseconds: ' . ($elapsed > 0 ? 'yes' : 'no');",
        "خروجی نمونه:\n500500 computed in a positive number of nanoseconds: yes\nنکته: نمونهٔ درس «Profiling» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1254,
        "Error Logs",
        "این درس به موضوع «Error Logs» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Error Logs: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Error Logs: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1254: Error Logs\n$file = tempnam(sys_get_temp_dir(), 'php-errlog-');\nerror_log('Application error example' . PHP_EOL, 3, $file);\necho trim((string) file_get_contents($file));\nunlink($file);",
        "خروجی نمونه:\nApplication error example\nنکته: نمونهٔ درس «Error Logs» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1255,
        "Monolog",
        "این درس به موضوع «Monolog» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Monolog: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Monolog: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1255: Monolog\n// پس از نصب monolog/monolog\n$logger = new Monolog\\Logger('app');\n$logger->pushHandler(new Monolog\\Handler\\StreamHandler('php://stdout'));\n$logger->info('Application started');",
        "خروجی نمونه:\nApplication started\nنکته: نمونهٔ درس «Monolog» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1256,
        "Structured Logging",
        "این درس به موضوع «Structured Logging» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Structured Logging: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Structured Logging: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1256: Structured Logging\n$log = json_encode(['level' => 'info', 'message' => 'User logged in', 'user_id' => 5]);\necho $log;",
        "خروجی نمونه:\n{\"level\":\"info\",\"message\":\"User logged in\",\"user_id\":5}\nنکته: نمونهٔ درس «Structured Logging» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1257,
        "Log Levels",
        "این درس به موضوع «Log Levels» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Log Levels: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Log Levels: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1257: Log Levels\n$levels = ['DEBUG', 'INFO', 'WARNING', 'ERROR', 'CRITICAL'];\necho implode(' < ', $levels);",
        "خروجی نمونه:\nDEBUG < INFO < WARNING < ERROR < CRITICAL\nنکته: نمونهٔ درس «Log Levels» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1258,
        "Application Monitoring",
        "این درس به موضوع «Application Monitoring» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Application Monitoring: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Application Monitoring: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1258: Application Monitoring\n$metrics = ['requests' => 120, 'errors' => 2];\necho 'Error rate: ' . round($metrics['errors'] / $metrics['requests'] * 100, 2) . '%';",
        "خروجی نمونه:\nError rate: 1.67%\nنکته: نمونهٔ درس «Application Monitoring» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1259,
        "Debugging Production Issues",
        "این درس به موضوع «Debugging Production Issues» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Debugging Production Issues: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Debugging Production Issues: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "<?php\n// PHP lesson 1259: Debugging Production Issues\n$log = ['timestamp' => '2025-01-01T10:00:00Z', 'level' => 'error', 'message' => 'Payment failed'];\necho $log['timestamp'] . ' ' . $log['level'] . ': ' . $log['message'];",
        "خروجی نمونه:\n2025-01-01T10:00:00Z error: Payment failed\nنکته: نمونهٔ درس «Debugging Production Issues» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "php");

    add(1260,
        "Continuous Integration",
        "این درس به موضوع «Continuous Integration» در بخش تست، دیباگ و لاگ می‌پردازد. انواع تست و TDD، PHPUnit و Pest، assertion و data provider و fixture و mock و stub و code coverage، API و database testing، دیباگ و Xdebug و breakpoint و stack trace و variable inspection و profiling، لاگ و Monolog و structured logging و سطح‌ها و monitoring و CI را یاد می‌گیرید.",
        ["Continuous Integration: رفتار موردنظر و حالت‌های مرزی را به تست قابل تکرار تبدیل کنید.", "Continuous Integration: تست‌ها را مستقل و معین نگه دارید و در production لاگ ساختاریافته با سطح مناسب و بدون دادهٔ حساس تولید کنید.", "تمرین کاربردی: برای یک تابع چند تست موفق و خطا بنویسید و یک خطای واقعی را با stack trace و لاگ دنبال نمایید."],
        "composer install\ncomposer test\n# PHP lesson 1260: Continuous Integration",
        "خروجی نمونه:\nدر CI وابستگی‌ها نصب و تست‌ها اجرا می‌شوند.\nنکته: نمونهٔ درس «Continuous Integration» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "ابتدا خطا را با تست بازتولید کنید و پس از رفع آن تست را نگه دارید تا از بازگشت مشکل جلوگیری شود.",
        "bash");

})();
