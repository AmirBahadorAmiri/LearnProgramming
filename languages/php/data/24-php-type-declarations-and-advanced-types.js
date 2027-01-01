(function () {
    const add = phpGroup("24. PHP Type Declarations and Advanced Types");

    add(546,
        "Scalar Type Declarations",
        "این درس به موضوع «Scalar Type Declarations» در بخش اعلان نوع و انواع پیشرفته می‌پردازد. اعلان نوع مقیاسی و بازگشتی، nullable، union، intersection، DNF، mixed، void، never، static، self، parent، object، iterable و callable، نوع‌های literal، واریانس، سازگاری، coercion و PHPDoc را یاد می‌گیرید.",
        ["Scalar Type Declarations: نوع دقیق ورودی و خروجی را در امضای تابع مشخص کنید.", "Scalar Type Declarations: در union و intersection ترتیب و معنای نوع‌ها را درست بنویسید و از mixed فقط در صورت ضرورت استفاده کنید.", "تمرین کاربردی: یک تابع با union nullable و نوع بازگشتی never یا static طراحی کنید و آن را آزمایش نمایید."],
        "<?php\n// PHP lesson 546: Scalar Type Declarations\nfunction greet(string $name, int $age): string {\n    return \"$name is $age\";\n}\necho greet('Sara', 25);",
        "خروجی نمونه:\nSara is 25\nنکته: نمونهٔ درس «Scalar Type Declarations» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اعلان نوع را همراه strict_types و PHPDoc دقیق نگه دارید تا کد خودمستند شود.",
        "php");

    add(547,
        "Return Type Declarations",
        "این درس به موضوع «Return Type Declarations» در بخش اعلان نوع و انواع پیشرفته می‌پردازد. اعلان نوع مقیاسی و بازگشتی، nullable، union، intersection، DNF، mixed، void، never، static، self، parent، object، iterable و callable، نوع‌های literal، واریانس، سازگاری، coercion و PHPDoc را یاد می‌گیرید.",
        ["Return Type Declarations: نوع دقیق ورودی و خروجی را در امضای تابع مشخص کنید.", "Return Type Declarations: در union و intersection ترتیب و معنای نوع‌ها را درست بنویسید و از mixed فقط در صورت ضرورت استفاده کنید.", "تمرین کاربردی: یک تابع با union nullable و نوع بازگشتی never یا static طراحی کنید و آن را آزمایش نمایید."],
        "<?php\n// PHP lesson 547: Return Type Declarations\nfunction sum(int $a, int $b): int { return $a + $b; }\necho sum(4, 5);",
        "خروجی نمونه:\n9\nنکته: نمونهٔ درس «Return Type Declarations» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اعلان نوع را همراه strict_types و PHPDoc دقیق نگه دارید تا کد خودمستند شود.",
        "php");

    add(548,
        "Nullable Types",
        "این درس به موضوع «Nullable Types» در بخش اعلان نوع و انواع پیشرفته می‌پردازد. اعلان نوع مقیاسی و بازگشتی، nullable، union، intersection، DNF، mixed، void، never، static، self، parent، object، iterable و callable، نوع‌های literal، واریانس، سازگاری، coercion و PHPDoc را یاد می‌گیرید.",
        ["Nullable Types: نوع دقیق ورودی و خروجی را در امضای تابع مشخص کنید.", "Nullable Types: در union و intersection ترتیب و معنای نوع‌ها را درست بنویسید و از mixed فقط در صورت ضرورت استفاده کنید.", "تمرین کاربردی: یک تابع با union nullable و نوع بازگشتی never یا static طراحی کنید و آن را آزمایش نمایید."],
        "<?php\n// PHP lesson 548: Nullable Types\nfunction label(?string $name): string {\n    return $name ?? 'Guest';\n}\necho label(null) . ' / ' . label('Sara');",
        "خروجی نمونه:\nGuest / Sara\nنکته: نمونهٔ درس «Nullable Types» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اعلان نوع را همراه strict_types و PHPDoc دقیق نگه دارید تا کد خودمستند شود.",
        "php");

    add(549,
        "Union Types",
        "این درس به موضوع «Union Types» در بخش اعلان نوع و انواع پیشرفته می‌پردازد. اعلان نوع مقیاسی و بازگشتی، nullable، union، intersection، DNF، mixed، void، never، static، self، parent، object، iterable و callable، نوع‌های literal، واریانس، سازگاری، coercion و PHPDoc را یاد می‌گیرید.",
        ["Union Types: نوع دقیق ورودی و خروجی را در امضای تابع مشخص کنید.", "Union Types: در union و intersection ترتیب و معنای نوع‌ها را درست بنویسید و از mixed فقط در صورت ضرورت استفاده کنید.", "تمرین کاربردی: یک تابع با union nullable و نوع بازگشتی never یا static طراحی کنید و آن را آزمایش نمایید."],
        "<?php\n// PHP lesson 549: Union Types\nfunction format(int|string $value): string { return (string) $value; }\necho format(5) . ' / ' . format('PHP');",
        "خروجی نمونه:\n5 / PHP\nنکته: نمونهٔ درس «Union Types» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اعلان نوع را همراه strict_types و PHPDoc دقیق نگه دارید تا کد خودمستند شود.",
        "php");

    add(550,
        "Intersection Types",
        "این درس به موضوع «Intersection Types» در بخش اعلان نوع و انواع پیشرفته می‌پردازد. اعلان نوع مقیاسی و بازگشتی، nullable، union، intersection، DNF، mixed، void، never، static، self، parent، object، iterable و callable، نوع‌های literal، واریانس، سازگاری، coercion و PHPDoc را یاد می‌گیرید.",
        ["Intersection Types: نوع دقیق ورودی و خروجی را در امضای تابع مشخص کنید.", "Intersection Types: در union و intersection ترتیب و معنای نوع‌ها را درست بنویسید و از mixed فقط در صورت ضرورت استفاده کنید.", "تمرین کاربردی: یک تابع با union nullable و نوع بازگشتی never یا static طراحی کنید و آن را آزمایش نمایید."],
        "<?php\n// PHP lesson 550: Intersection Types\ninterface A { public function a(): string; }\ninterface B { public function b(): string; }\nclass AB implements A, B {\n    public function a(): string { return 'A'; }\n    public function b(): string { return 'B'; }\n}\nfunction useBoth(A&B $item): string { return $item->a() . $item->b(); }\necho useBoth(new AB());",
        "خروجی نمونه:\nAB\nنکته: نمونهٔ درس «Intersection Types» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اعلان نوع را همراه strict_types و PHPDoc دقیق نگه دارید تا کد خودمستند شود.",
        "php");

    add(551,
        "Disjunctive Normal Form Types",
        "این درس به موضوع «Disjunctive Normal Form Types» در بخش اعلان نوع و انواع پیشرفته می‌پردازد. اعلان نوع مقیاسی و بازگشتی، nullable، union، intersection، DNF، mixed، void، never، static، self، parent، object، iterable و callable، نوع‌های literal، واریانس، سازگاری، coercion و PHPDoc را یاد می‌گیرید.",
        ["Disjunctive Normal Form Types: نوع دقیق ورودی و خروجی را در امضای تابع مشخص کنید.", "Disjunctive Normal Form Types: در union و intersection ترتیب و معنای نوع‌ها را درست بنویسید و از mixed فقط در صورت ضرورت استفاده کنید.", "تمرین کاربردی: یک تابع با union nullable و نوع بازگشتی never یا static طراحی کنید و آن را آزمایش نمایید."],
        "<?php\n// PHP lesson 551: Disjunctive Normal Form Types\ninterface A { public function name(): string; }\ninterface B { public function id(): int; }\nclass Item implements A, B {\n    public function name(): string { return 'Book'; }\n    public function id(): int { return 3; }\n}\nfunction show((A&B)|null $item): string { return $item === null ? 'none' : $item->name(); }\necho show(new Item()) . ' / ' . show(null);",
        "خروجی نمونه:\nBook / none\nنکته: نمونهٔ درس «Disjunctive Normal Form Types» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اعلان نوع را همراه strict_types و PHPDoc دقیق نگه دارید تا کد خودمستند شود.",
        "php");

    add(552,
        "Mixed Type",
        "این درس به موضوع «Mixed Type» در بخش اعلان نوع و انواع پیشرفته می‌پردازد. اعلان نوع مقیاسی و بازگشتی، nullable، union، intersection، DNF، mixed، void، never، static، self، parent، object، iterable و callable، نوع‌های literal، واریانس، سازگاری، coercion و PHPDoc را یاد می‌گیرید.",
        ["Mixed Type: نوع دقیق ورودی و خروجی را در امضای تابع مشخص کنید.", "Mixed Type: در union و intersection ترتیب و معنای نوع‌ها را درست بنویسید و از mixed فقط در صورت ضرورت استفاده کنید.", "تمرین کاربردی: یک تابع با union nullable و نوع بازگشتی never یا static طراحی کنید و آن را آزمایش نمایید."],
        "<?php\n// PHP lesson 552: Mixed Type\nfunction describe(mixed $value): string { return get_debug_type($value); }\necho describe(1) . ' / ' . describe('a') . ' / ' . describe(null);",
        "خروجی نمونه:\nint / string / null\nنکته: نمونهٔ درس «Mixed Type» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اعلان نوع را همراه strict_types و PHPDoc دقیق نگه دارید تا کد خودمستند شود.",
        "php");

    add(553,
        "Void Type",
        "این درس به موضوع «Void Type» در بخش اعلان نوع و انواع پیشرفته می‌پردازد. اعلان نوع مقیاسی و بازگشتی، nullable، union، intersection، DNF، mixed، void، never، static، self، parent، object، iterable و callable، نوع‌های literal، واریانس، سازگاری، coercion و PHPDoc را یاد می‌گیرید.",
        ["Void Type: نوع دقیق ورودی و خروجی را در امضای تابع مشخص کنید.", "Void Type: در union و intersection ترتیب و معنای نوع‌ها را درست بنویسید و از mixed فقط در صورت ضرورت استفاده کنید.", "تمرین کاربردی: یک تابع با union nullable و نوع بازگشتی never یا static طراحی کنید و آن را آزمایش نمایید."],
        "<?php\n// PHP lesson 553: Void Type\nfunction write(string $text): void { echo $text; }\nwrite('void returns nothing');",
        "خروجی نمونه:\nvoid returns nothing\nنکته: نمونهٔ درس «Void Type» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اعلان نوع را همراه strict_types و PHPDoc دقیق نگه دارید تا کد خودمستند شود.",
        "php");

    add(554,
        "Never Type",
        "این درس به موضوع «Never Type» در بخش اعلان نوع و انواع پیشرفته می‌پردازد. اعلان نوع مقیاسی و بازگشتی، nullable، union، intersection، DNF، mixed، void، never، static، self، parent، object، iterable و callable، نوع‌های literal، واریانس، سازگاری، coercion و PHPDoc را یاد می‌گیرید.",
        ["Never Type: نوع دقیق ورودی و خروجی را در امضای تابع مشخص کنید.", "Never Type: در union و intersection ترتیب و معنای نوع‌ها را درست بنویسید و از mixed فقط در صورت ضرورت استفاده کنید.", "تمرین کاربردی: یک تابع با union nullable و نوع بازگشتی never یا static طراحی کنید و آن را آزمایش نمایید."],
        "<?php\n// PHP lesson 554: Never Type\nfunction fail(): never { throw new RuntimeException('stop'); }\ntry { fail(); } catch (RuntimeException $e) { echo 'never returned'; }",
        "خروجی نمونه:\nnever returned\nنکته: نمونهٔ درس «Never Type» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اعلان نوع را همراه strict_types و PHPDoc دقیق نگه دارید تا کد خودمستند شود.",
        "php");

    add(555,
        "Static Return Type",
        "این درس به موضوع «Static Return Type» در بخش اعلان نوع و انواع پیشرفته می‌پردازد. اعلان نوع مقیاسی و بازگشتی، nullable، union، intersection، DNF، mixed، void، never، static، self، parent، object، iterable و callable، نوع‌های literal، واریانس، سازگاری، coercion و PHPDoc را یاد می‌گیرید.",
        ["Static Return Type: نوع دقیق ورودی و خروجی را در امضای تابع مشخص کنید.", "Static Return Type: در union و intersection ترتیب و معنای نوع‌ها را درست بنویسید و از mixed فقط در صورت ضرورت استفاده کنید.", "تمرین کاربردی: یک تابع با union nullable و نوع بازگشتی never یا static طراحی کنید و آن را آزمایش نمایید."],
        "<?php\n// PHP lesson 555: Static Return Type\nclass A {\n    public static function make(): static { return new static(); }\n}\nclass B extends A {}\necho get_class(B::make());",
        "خروجی نمونه:\nB\nنکته: نمونهٔ درس «Static Return Type» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اعلان نوع را همراه strict_types و PHPDoc دقیق نگه دارید تا کد خودمستند شود.",
        "php");

    add(556,
        "Self Type",
        "این درس به موضوع «Self Type» در بخش اعلان نوع و انواع پیشرفته می‌پردازد. اعلان نوع مقیاسی و بازگشتی، nullable، union، intersection، DNF، mixed، void، never، static، self، parent، object، iterable و callable، نوع‌های literal، واریانس، سازگاری، coercion و PHPDoc را یاد می‌گیرید.",
        ["Self Type: نوع دقیق ورودی و خروجی را در امضای تابع مشخص کنید.", "Self Type: در union و intersection ترتیب و معنای نوع‌ها را درست بنویسید و از mixed فقط در صورت ضرورت استفاده کنید.", "تمرین کاربردی: یک تابع با union nullable و نوع بازگشتی never یا static طراحی کنید و آن را آزمایش نمایید."],
        "<?php\n// PHP lesson 556: Self Type\nclass A {\n    public function copy(): self { return $this; }\n}\necho get_class((new A())->copy());",
        "خروجی نمونه:\nA\nنکته: نمونهٔ درس «Self Type» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اعلان نوع را همراه strict_types و PHPDoc دقیق نگه دارید تا کد خودمستند شود.",
        "php");

    add(557,
        "Parent Type",
        "این درس به موضوع «Parent Type» در بخش اعلان نوع و انواع پیشرفته می‌پردازد. اعلان نوع مقیاسی و بازگشتی، nullable، union، intersection، DNF، mixed، void، never، static، self، parent، object، iterable و callable، نوع‌های literal، واریانس، سازگاری، coercion و PHPDoc را یاد می‌گیرید.",
        ["Parent Type: نوع دقیق ورودی و خروجی را در امضای تابع مشخص کنید.", "Parent Type: در union و intersection ترتیب و معنای نوع‌ها را درست بنویسید و از mixed فقط در صورت ضرورت استفاده کنید.", "تمرین کاربردی: یک تابع با union nullable و نوع بازگشتی never یا static طراحی کنید و آن را آزمایش نمایید."],
        "<?php\n// PHP lesson 557: Parent Type\nclass Base {}\nclass Child extends Base {\n    public function makeParent(): parent { return new Base(); }\n}\necho get_class((new Child())->makeParent());",
        "خروجی نمونه:\nBase\nنکته: نمونهٔ درس «Parent Type» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اعلان نوع را همراه strict_types و PHPDoc دقیق نگه دارید تا کد خودمستند شود.",
        "php");

    add(558,
        "Object Type",
        "این درس به موضوع «Object Type» در بخش اعلان نوع و انواع پیشرفته می‌پردازد. اعلان نوع مقیاسی و بازگشتی، nullable، union، intersection، DNF، mixed، void، never، static، self، parent، object، iterable و callable، نوع‌های literal، واریانس، سازگاری، coercion و PHPDoc را یاد می‌گیرید.",
        ["Object Type: نوع دقیق ورودی و خروجی را در امضای تابع مشخص کنید.", "Object Type: در union و intersection ترتیب و معنای نوع‌ها را درست بنویسید و از mixed فقط در صورت ضرورت استفاده کنید.", "تمرین کاربردی: یک تابع با union nullable و نوع بازگشتی never یا static طراحی کنید و آن را آزمایش نمایید."],
        "<?php\n// PHP lesson 558: Object Type\nfunction className(object $object): string { return get_class($object); }\necho className(new stdClass());",
        "خروجی نمونه:\nstdClass\nنکته: نمونهٔ درس «Object Type» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اعلان نوع را همراه strict_types و PHPDoc دقیق نگه دارید تا کد خودمستند شود.",
        "php");

    add(559,
        "Iterable Type",
        "این درس به موضوع «Iterable Type» در بخش اعلان نوع و انواع پیشرفته می‌پردازد. اعلان نوع مقیاسی و بازگشتی، nullable، union، intersection، DNF، mixed، void، never، static، self، parent، object، iterable و callable، نوع‌های literal، واریانس، سازگاری، coercion و PHPDoc را یاد می‌گیرید.",
        ["Iterable Type: نوع دقیق ورودی و خروجی را در امضای تابع مشخص کنید.", "Iterable Type: در union و intersection ترتیب و معنای نوع‌ها را درست بنویسید و از mixed فقط در صورت ضرورت استفاده کنید.", "تمرین کاربردی: یک تابع با union nullable و نوع بازگشتی never یا static طراحی کنید و آن را آزمایش نمایید."],
        "<?php\n// PHP lesson 559: Iterable Type\nfunction total(iterable $items): int {\n    $sum = 0;\n    foreach ($items as $item) { $sum += $item; }\n    return $sum;\n}\necho total([1, 2, 3]);",
        "خروجی نمونه:\n6\nنکته: نمونهٔ درس «Iterable Type» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اعلان نوع را همراه strict_types و PHPDoc دقیق نگه دارید تا کد خودمستند شود.",
        "php");

    add(560,
        "Callable Type",
        "این درس به موضوع «Callable Type» در بخش اعلان نوع و انواع پیشرفته می‌پردازد. اعلان نوع مقیاسی و بازگشتی، nullable، union، intersection، DNF، mixed، void، never، static، self، parent، object، iterable و callable، نوع‌های literal، واریانس، سازگاری، coercion و PHPDoc را یاد می‌گیرید.",
        ["Callable Type: نوع دقیق ورودی و خروجی را در امضای تابع مشخص کنید.", "Callable Type: در union و intersection ترتیب و معنای نوع‌ها را درست بنویسید و از mixed فقط در صورت ضرورت استفاده کنید.", "تمرین کاربردی: یک تابع با union nullable و نوع بازگشتی never یا static طراحی کنید و آن را آزمایش نمایید."],
        "<?php\n// PHP lesson 560: Callable Type\nfunction run(callable $fn, int $value): int { return $fn($value); }\necho run(fn($n) => $n + 1, 4);",
        "خروجی نمونه:\n5\nنکته: نمونهٔ درس «Callable Type» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اعلان نوع را همراه strict_types و PHPDoc دقیق نگه دارید تا کد خودمستند شود.",
        "php");

    add(561,
        "Literal Boolean Types",
        "این درس به موضوع «Literal Boolean Types» در بخش اعلان نوع و انواع پیشرفته می‌پردازد. اعلان نوع مقیاسی و بازگشتی، nullable، union، intersection، DNF، mixed، void، never، static، self، parent، object، iterable و callable، نوع‌های literal، واریانس، سازگاری، coercion و PHPDoc را یاد می‌گیرید.",
        ["Literal Boolean Types: نوع دقیق ورودی و خروجی را در امضای تابع مشخص کنید.", "Literal Boolean Types: در union و intersection ترتیب و معنای نوع‌ها را درست بنویسید و از mixed فقط در صورت ضرورت استفاده کنید.", "تمرین کاربردی: یک تابع با union nullable و نوع بازگشتی never یا static طراحی کنید و آن را آزمایش نمایید."],
        "<?php\n// PHP lesson 561: Literal Boolean Types\nfunction yes(): true { return true; }\nfunction no(): false { return false; }\nvar_dump(yes());\nvar_dump(no());",
        "خروجی نمونه:\nbool(true)\nbool(false)\nنکته: نمونهٔ درس «Literal Boolean Types» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اعلان نوع را همراه strict_types و PHPDoc دقیق نگه دارید تا کد خودمستند شود.",
        "php");

    add(562,
        "Null Type",
        "این درس به موضوع «Null Type» در بخش اعلان نوع و انواع پیشرفته می‌پردازد. اعلان نوع مقیاسی و بازگشتی، nullable، union، intersection، DNF، mixed، void، never، static، self، parent، object، iterable و callable، نوع‌های literal، واریانس، سازگاری، coercion و PHPDoc را یاد می‌گیرید.",
        ["Null Type: نوع دقیق ورودی و خروجی را در امضای تابع مشخص کنید.", "Null Type: در union و intersection ترتیب و معنای نوع‌ها را درست بنویسید و از mixed فقط در صورت ضرورت استفاده کنید.", "تمرین کاربردی: یک تابع با union nullable و نوع بازگشتی never یا static طراحی کنید و آن را آزمایش نمایید."],
        "<?php\n// PHP lesson 562: Null Type\nfunction nothing(): null { return null; }\nvar_dump(nothing());",
        "خروجی نمونه:\nNULL\nنکته: نمونهٔ درس «Null Type» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اعلان نوع را همراه strict_types و PHPDoc دقیق نگه دارید تا کد خودمستند شود.",
        "php");

    add(563,
        "Type Variance",
        "این درس به موضوع «Type Variance» در بخش اعلان نوع و انواع پیشرفته می‌پردازد. اعلان نوع مقیاسی و بازگشتی، nullable، union، intersection، DNF، mixed، void، never، static، self، parent، object، iterable و callable، نوع‌های literal، واریانس، سازگاری، coercion و PHPDoc را یاد می‌گیرید.",
        ["Type Variance: نوع دقیق ورودی و خروجی را در امضای تابع مشخص کنید.", "Type Variance: در union و intersection ترتیب و معنای نوع‌ها را درست بنویسید و از mixed فقط در صورت ضرورت استفاده کنید.", "تمرین کاربردی: یک تابع با union nullable و نوع بازگشتی never یا static طراحی کنید و آن را آزمایش نمایید."],
        "<?php\n// PHP lesson 563: Type Variance\nclass Animal {}\nclass Dog extends Animal {}\nclass Base { public function get(): Animal { return new Animal(); } }\nclass Child extends Base { public function get(): Dog { return new Dog(); } }\necho get_class((new Child())->get());",
        "خروجی نمونه:\nDog\nنکته: نمونهٔ درس «Type Variance» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اعلان نوع را همراه strict_types و PHPDoc دقیق نگه دارید تا کد خودمستند شود.",
        "php");

    add(564,
        "Covariance",
        "این درس به موضوع «Covariance» در بخش اعلان نوع و انواع پیشرفته می‌پردازد. اعلان نوع مقیاسی و بازگشتی، nullable، union، intersection، DNF، mixed، void، never، static، self، parent، object، iterable و callable، نوع‌های literal، واریانس، سازگاری، coercion و PHPDoc را یاد می‌گیرید.",
        ["Covariance: نوع دقیق ورودی و خروجی را در امضای تابع مشخص کنید.", "Covariance: در union و intersection ترتیب و معنای نوع‌ها را درست بنویسید و از mixed فقط در صورت ضرورت استفاده کنید.", "تمرین کاربردی: یک تابع با union nullable و نوع بازگشتی never یا static طراحی کنید و آن را آزمایش نمایید."],
        "<?php\n// PHP lesson 564: Covariance\nclass Animal {}\nclass Dog extends Animal {}\ninterface Factory { public function make(): Animal; }\nclass DogFactory implements Factory { public function make(): Dog { return new Dog(); } }\necho get_class((new DogFactory())->make());",
        "خروجی نمونه:\nDog\nنکته: نمونهٔ درس «Covariance» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اعلان نوع را همراه strict_types و PHPDoc دقیق نگه دارید تا کد خودمستند شود.",
        "php");

    add(565,
        "Contravariance",
        "این درس به موضوع «Contravariance» در بخش اعلان نوع و انواع پیشرفته می‌پردازد. اعلان نوع مقیاسی و بازگشتی، nullable، union، intersection، DNF، mixed، void، never، static، self، parent، object، iterable و callable، نوع‌های literal، واریانس، سازگاری، coercion و PHPDoc را یاد می‌گیرید.",
        ["Contravariance: نوع دقیق ورودی و خروجی را در امضای تابع مشخص کنید.", "Contravariance: در union و intersection ترتیب و معنای نوع‌ها را درست بنویسید و از mixed فقط در صورت ضرورت استفاده کنید.", "تمرین کاربردی: یک تابع با union nullable و نوع بازگشتی never یا static طراحی کنید و آن را آزمایش نمایید."],
        "<?php\n// PHP lesson 565: Contravariance\nclass Animal {}\nclass Dog extends Animal {}\nclass Base { public function handle(Dog $dog): string { return 'base'; } }\nclass Child extends Base { public function handle(Animal $animal): string { return 'child'; } }\necho (new Child())->handle(new Dog());",
        "خروجی نمونه:\nchild\nنکته: نمونهٔ درس «Contravariance» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اعلان نوع را همراه strict_types و PHPDoc دقیق نگه دارید تا کد خودمستند شود.",
        "php");

    add(566,
        "Property Type Variance",
        "این درس به موضوع «Property Type Variance» در بخش اعلان نوع و انواع پیشرفته می‌پردازد. اعلان نوع مقیاسی و بازگشتی، nullable، union، intersection، DNF، mixed، void، never، static، self، parent، object، iterable و callable، نوع‌های literal، واریانس، سازگاری، coercion و PHPDoc را یاد می‌گیرید.",
        ["Property Type Variance: نوع دقیق ورودی و خروجی را در امضای تابع مشخص کنید.", "Property Type Variance: در union و intersection ترتیب و معنای نوع‌ها را درست بنویسید و از mixed فقط در صورت ضرورت استفاده کنید.", "تمرین کاربردی: یک تابع با union nullable و نوع بازگشتی never یا static طراحی کنید و آن را آزمایش نمایید."],
        "<?php\n// PHP lesson 566: Property Type Variance\nclass Animal {}\nclass Dog extends Animal {}\nclass Base { public function get(): Animal { return new Animal(); } }\nclass Child extends Base { public function get(): Dog { return new Dog(); } }\necho get_class((new Child())->get());",
        "خروجی نمونه:\nDog\nنکته: نمونهٔ درس «Property Type Variance» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اعلان نوع را همراه strict_types و PHPDoc دقیق نگه دارید تا کد خودمستند شود.",
        "php");

    add(567,
        "Type Compatibility",
        "این درس به موضوع «Type Compatibility» در بخش اعلان نوع و انواع پیشرفته می‌پردازد. اعلان نوع مقیاسی و بازگشتی، nullable، union، intersection، DNF، mixed، void، never، static، self، parent، object، iterable و callable، نوع‌های literal، واریانس، سازگاری، coercion و PHPDoc را یاد می‌گیرید.",
        ["Type Compatibility: نوع دقیق ورودی و خروجی را در امضای تابع مشخص کنید.", "Type Compatibility: در union و intersection ترتیب و معنای نوع‌ها را درست بنویسید و از mixed فقط در صورت ضرورت استفاده کنید.", "تمرین کاربردی: یک تابع با union nullable و نوع بازگشتی never یا static طراحی کنید و آن را آزمایش نمایید."],
        "<?php\n// PHP lesson 567: Type Compatibility\nfunction add(int|float $a, int|float $b): int|float { return $a + $b; }\necho add(2, 3) . ' / ' . add(1.5, 2.5);",
        "خروجی نمونه:\n5 / 4\nنکته: نمونهٔ درس «Type Compatibility» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اعلان نوع را همراه strict_types و PHPDoc دقیق نگه دارید تا کد خودمستند شود.",
        "php");

    add(568,
        "Type Coercion Rules",
        "این درس به موضوع «Type Coercion Rules» در بخش اعلان نوع و انواع پیشرفته می‌پردازد. اعلان نوع مقیاسی و بازگشتی، nullable، union، intersection، DNF، mixed، void، never، static، self، parent، object، iterable و callable، نوع‌های literal، واریانس، سازگاری، coercion و PHPDoc را یاد می‌گیرید.",
        ["Type Coercion Rules: نوع دقیق ورودی و خروجی را در امضای تابع مشخص کنید.", "Type Coercion Rules: در union و intersection ترتیب و معنای نوع‌ها را درست بنویسید و از mixed فقط در صورت ضرورت استفاده کنید.", "تمرین کاربردی: یک تابع با union nullable و نوع بازگشتی never یا static طراحی کنید و آن را آزمایش نمایید."],
        "<?php\n// PHP lesson 568: Type Coercion Rules\nfunction add(int $a, int $b): int { return $a + $b; }\necho add('4', 5);",
        "خروجی نمونه:\n9\nنکته: نمونهٔ درس «Type Coercion Rules» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اعلان نوع را همراه strict_types و PHPDoc دقیق نگه دارید تا کد خودمستند شود.",
        "php");

    add(569,
        "Strict Type Checking",
        "این درس به موضوع «Strict Type Checking» در بخش اعلان نوع و انواع پیشرفته می‌پردازد. اعلان نوع مقیاسی و بازگشتی، nullable، union، intersection، DNF، mixed، void، never، static، self، parent، object، iterable و callable، نوع‌های literal، واریانس، سازگاری، coercion و PHPDoc را یاد می‌گیرید.",
        ["Strict Type Checking: نوع دقیق ورودی و خروجی را در امضای تابع مشخص کنید.", "Strict Type Checking: در union و intersection ترتیب و معنای نوع‌ها را درست بنویسید و از mixed فقط در صورت ضرورت استفاده کنید.", "تمرین کاربردی: یک تابع با union nullable و نوع بازگشتی never یا static طراحی کنید و آن را آزمایش نمایید."],
        "<?php\ndeclare(strict_types=1);\n// PHP lesson 569: Strict Type Checking\nfunction add(int $a, int $b): int { return $a + $b; }\ntry {\n    add('4', 5);\n} catch (TypeError $e) {\n    echo 'TypeError in strict mode';\n}",
        "خروجی نمونه:\nTypeError in strict mode\nنکته: نمونهٔ درس «Strict Type Checking» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اعلان نوع را همراه strict_types و PHPDoc دقیق نگه دارید تا کد خودمستند شود.",
        "php");

    add(570,
        "PHPDoc Type Annotations",
        "این درس به موضوع «PHPDoc Type Annotations» در بخش اعلان نوع و انواع پیشرفته می‌پردازد. اعلان نوع مقیاسی و بازگشتی، nullable، union، intersection، DNF، mixed، void، never، static، self، parent، object، iterable و callable، نوع‌های literal، واریانس، سازگاری، coercion و PHPDoc را یاد می‌گیرید.",
        ["PHPDoc Type Annotations: نوع دقیق ورودی و خروجی را در امضای تابع مشخص کنید.", "PHPDoc Type Annotations: در union و intersection ترتیب و معنای نوع‌ها را درست بنویسید و از mixed فقط در صورت ضرورت استفاده کنید.", "تمرین کاربردی: یک تابع با union nullable و نوع بازگشتی never یا static طراحی کنید و آن را آزمایش نمایید."],
        "<?php\n// PHP lesson 570: PHPDoc Type Annotations\n/**\n * @param array<int, string> $items\n * @return string\n */\nfunction joinItems(array $items): string { return implode(', ', $items); }\necho joinItems(['PHP', 'SQL']);",
        "خروجی نمونه:\nPHP, SQL\nنکته: نمونهٔ درس «PHPDoc Type Annotations» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اعلان نوع را همراه strict_types و PHPDoc دقیق نگه دارید تا کد خودمستند شود.",
        "php");

})();
