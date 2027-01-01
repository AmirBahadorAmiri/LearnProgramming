(function () {
    const add = phpGroup("38. PHP File Uploads");

    add(901,
        "Introduction to File Uploads",
        "این درس به موضوع «Introduction to File Uploads» در بخش بارگذاری فایل می‌پردازد. ورودی فایل HTML، چند فایل، $_FILES و ساختار و کدهای خطا، بررسی اندازه و پسوند و MIME، finfo، is_uploaded_file و move_uploaded_file، پوشهٔ مقصد، تصویر و سند و نام‌گذاری امن و امنیت بارگذاری را یاد می‌گیرید.",
        ["Introduction to File Uploads: نوع و اندازه و مقصد فایل را قبل از جابه‌جایی اعتبارسنجی کنید.", "Introduction to File Uploads: به نوع MIME اعلام‌شده توسط کاربر اعتماد نکنید و نام فایل را تولید یا پاک‌سازی کنید و از اجرای فایل در مقصد جلوگیری نمایید.", "تمرین کاربردی: یک گردش کار بارگذاری ایمن با بررسی خطا، اندازه، MIME و نام تصادفی بنویسید."],
        "<?php\n// PHP lesson 901: Introduction to File Uploads\n$maxSize = 2 * 1024 * 1024;\necho 'Maximum upload size: ' . $maxSize . ' bytes';",
        "خروجی نمونه:\nMaximum upload size: 2097152 bytes\nنکته: نمونهٔ درس «Introduction to File Uploads» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های بارگذاری‌شده را خارج از ریشهٔ اجرا یا با تنظیمات وب‌سرور غیرقابل‌اجرا نگه دارید و مجوزها را محدود کنید.",
        "php");

    add(902,
        "HTML File Input",
        "این درس به موضوع «HTML File Input» در بخش بارگذاری فایل می‌پردازد. ورودی فایل HTML، چند فایل، $_FILES و ساختار و کدهای خطا، بررسی اندازه و پسوند و MIME، finfo، is_uploaded_file و move_uploaded_file، پوشهٔ مقصد، تصویر و سند و نام‌گذاری امن و امنیت بارگذاری را یاد می‌گیرید.",
        ["HTML File Input: نوع و اندازه و مقصد فایل را قبل از جابه‌جایی اعتبارسنجی کنید.", "HTML File Input: به نوع MIME اعلام‌شده توسط کاربر اعتماد نکنید و نام فایل را تولید یا پاک‌سازی کنید و از اجرای فایل در مقصد جلوگیری نمایید.", "تمرین کاربردی: یک گردش کار بارگذاری ایمن با بررسی خطا، اندازه، MIME و نام تصادفی بنویسید."],
        "<?php\n// PHP lesson 902: HTML File Input\necho '<input type=\"file\" name=\"document\" accept=\".pdf,.doc,.docx\">';",
        "خروجی نمونه:\n<input type=\"file\" name=\"document\" accept=\".pdf,.doc,.docx\">\nنکته: نمونهٔ درس «HTML File Input» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های بارگذاری‌شده را خارج از ریشهٔ اجرا یا با تنظیمات وب‌سرور غیرقابل‌اجرا نگه دارید و مجوزها را محدود کنید.",
        "php");

    add(903,
        "Multiple File Uploads",
        "این درس به موضوع «Multiple File Uploads» در بخش بارگذاری فایل می‌پردازد. ورودی فایل HTML، چند فایل، $_FILES و ساختار و کدهای خطا، بررسی اندازه و پسوند و MIME، finfo، is_uploaded_file و move_uploaded_file، پوشهٔ مقصد، تصویر و سند و نام‌گذاری امن و امنیت بارگذاری را یاد می‌گیرید.",
        ["Multiple File Uploads: نوع و اندازه و مقصد فایل را قبل از جابه‌جایی اعتبارسنجی کنید.", "Multiple File Uploads: به نوع MIME اعلام‌شده توسط کاربر اعتماد نکنید و نام فایل را تولید یا پاک‌سازی کنید و از اجرای فایل در مقصد جلوگیری نمایید.", "تمرین کاربردی: یک گردش کار بارگذاری ایمن با بررسی خطا، اندازه، MIME و نام تصادفی بنویسید."],
        "<?php\n// PHP lesson 903: Multiple File Uploads\necho '<input type=\"file\" name=\"photos[]\" multiple>';",
        "خروجی نمونه:\n<input type=\"file\" name=\"photos[]\" multiple>\nنکته: نمونهٔ درس «Multiple File Uploads» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های بارگذاری‌شده را خارج از ریشهٔ اجرا یا با تنظیمات وب‌سرور غیرقابل‌اجرا نگه دارید و مجوزها را محدود کنید.",
        "php");

    add(904,
        "$_FILES Superglobal",
        "این درس به موضوع «$_FILES Superglobal» در بخش بارگذاری فایل می‌پردازد. ورودی فایل HTML، چند فایل، $_FILES و ساختار و کدهای خطا، بررسی اندازه و پسوند و MIME، finfo، is_uploaded_file و move_uploaded_file، پوشهٔ مقصد، تصویر و سند و نام‌گذاری امن و امنیت بارگذاری را یاد می‌گیرید.",
        ["$_FILES Superglobal: نوع و اندازه و مقصد فایل را قبل از جابه‌جایی اعتبارسنجی کنید.", "$_FILES Superglobal: به نوع MIME اعلام‌شده توسط کاربر اعتماد نکنید و نام فایل را تولید یا پاک‌سازی کنید و از اجرای فایل در مقصد جلوگیری نمایید.", "تمرین کاربردی: یک گردش کار بارگذاری ایمن با بررسی خطا، اندازه، MIME و نام تصادفی بنویسید."],
        "<?php\n// PHP lesson 904: $_FILES Superglobal\n$_FILES['avatar'] = ['name' => 'avatar.png', 'type' => 'image/png', 'size' => 512, 'error' => UPLOAD_ERR_OK];\necho $_FILES['avatar']['name'] . ' (' . $_FILES['avatar']['size'] . ' bytes)';",
        "خروجی نمونه:\navatar.png (512 bytes)\nنکته: نمونهٔ درس «$_FILES Superglobal» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های بارگذاری‌شده را خارج از ریشهٔ اجرا یا با تنظیمات وب‌سرور غیرقابل‌اجرا نگه دارید و مجوزها را محدود کنید.",
        "php");

    add(905,
        "File Upload Structure",
        "این درس به موضوع «File Upload Structure» در بخش بارگذاری فایل می‌پردازد. ورودی فایل HTML، چند فایل، $_FILES و ساختار و کدهای خطا، بررسی اندازه و پسوند و MIME، finfo، is_uploaded_file و move_uploaded_file، پوشهٔ مقصد، تصویر و سند و نام‌گذاری امن و امنیت بارگذاری را یاد می‌گیرید.",
        ["File Upload Structure: نوع و اندازه و مقصد فایل را قبل از جابه‌جایی اعتبارسنجی کنید.", "File Upload Structure: به نوع MIME اعلام‌شده توسط کاربر اعتماد نکنید و نام فایل را تولید یا پاک‌سازی کنید و از اجرای فایل در مقصد جلوگیری نمایید.", "تمرین کاربردی: یک گردش کار بارگذاری ایمن با بررسی خطا، اندازه، MIME و نام تصادفی بنویسید."],
        "<?php\n// PHP lesson 905: File Upload Structure\n$_FILES['doc'] = ['name' => 'notes.txt', 'type' => 'text/plain', 'tmp_name' => '/tmp/php123', 'error' => UPLOAD_ERR_OK, 'size' => 120];\nforeach (['name', 'type', 'size', 'error'] as $key) {\n    echo $key . '=' . $_FILES['doc'][$key] . PHP_EOL;\n}",
        "خروجی نمونه:\nname=notes.txt\ntype=text/plain\nsize=120\nerror=0\nنکته: نمونهٔ درس «File Upload Structure» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های بارگذاری‌شده را خارج از ریشهٔ اجرا یا با تنظیمات وب‌سرور غیرقابل‌اجرا نگه دارید و مجوزها را محدود کنید.",
        "php");

    add(906,
        "Upload Error Codes",
        "این درس به موضوع «Upload Error Codes» در بخش بارگذاری فایل می‌پردازد. ورودی فایل HTML، چند فایل، $_FILES و ساختار و کدهای خطا، بررسی اندازه و پسوند و MIME، finfo، is_uploaded_file و move_uploaded_file، پوشهٔ مقصد، تصویر و سند و نام‌گذاری امن و امنیت بارگذاری را یاد می‌گیرید.",
        ["Upload Error Codes: نوع و اندازه و مقصد فایل را قبل از جابه‌جایی اعتبارسنجی کنید.", "Upload Error Codes: به نوع MIME اعلام‌شده توسط کاربر اعتماد نکنید و نام فایل را تولید یا پاک‌سازی کنید و از اجرای فایل در مقصد جلوگیری نمایید.", "تمرین کاربردی: یک گردش کار بارگذاری ایمن با بررسی خطا، اندازه، MIME و نام تصادفی بنویسید."],
        "<?php\n// PHP lesson 906: Upload Error Codes\n$errors = [UPLOAD_ERR_OK => 'OK', UPLOAD_ERR_INI_SIZE => 'Exceeds ini size', UPLOAD_ERR_FORM_SIZE => 'Exceeds form size', UPLOAD_ERR_PARTIAL => 'Partial upload', UPLOAD_ERR_NO_FILE => 'No file'];\necho $errors[UPLOAD_ERR_FORM_SIZE];",
        "خروجی نمونه:\nExceeds form size\nنکته: نمونهٔ درس «Upload Error Codes» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های بارگذاری‌شده را خارج از ریشهٔ اجرا یا با تنظیمات وب‌سرور غیرقابل‌اجرا نگه دارید و مجوزها را محدود کنید.",
        "php");

    add(907,
        "Upload Size Validation",
        "این درس به موضوع «Upload Size Validation» در بخش بارگذاری فایل می‌پردازد. ورودی فایل HTML، چند فایل، $_FILES و ساختار و کدهای خطا، بررسی اندازه و پسوند و MIME، finfo، is_uploaded_file و move_uploaded_file، پوشهٔ مقصد، تصویر و سند و نام‌گذاری امن و امنیت بارگذاری را یاد می‌گیرید.",
        ["Upload Size Validation: نوع و اندازه و مقصد فایل را قبل از جابه‌جایی اعتبارسنجی کنید.", "Upload Size Validation: به نوع MIME اعلام‌شده توسط کاربر اعتماد نکنید و نام فایل را تولید یا پاک‌سازی کنید و از اجرای فایل در مقصد جلوگیری نمایید.", "تمرین کاربردی: یک گردش کار بارگذاری ایمن با بررسی خطا، اندازه، MIME و نام تصادفی بنویسید."],
        "<?php\n// PHP lesson 907: Upload Size Validation\n$size = 3 * 1024 * 1024;\n$max = 2 * 1024 * 1024;\necho $size <= $max ? 'Size accepted' : 'File too large';",
        "خروجی نمونه:\nFile too large\nنکته: نمونهٔ درس «Upload Size Validation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های بارگذاری‌شده را خارج از ریشهٔ اجرا یا با تنظیمات وب‌سرور غیرقابل‌اجرا نگه دارید و مجوزها را محدود کنید.",
        "php");

    add(908,
        "File Extension Validation",
        "این درس به موضوع «File Extension Validation» در بخش بارگذاری فایل می‌پردازد. ورودی فایل HTML، چند فایل، $_FILES و ساختار و کدهای خطا، بررسی اندازه و پسوند و MIME، finfo، is_uploaded_file و move_uploaded_file، پوشهٔ مقصد، تصویر و سند و نام‌گذاری امن و امنیت بارگذاری را یاد می‌گیرید.",
        ["File Extension Validation: نوع و اندازه و مقصد فایل را قبل از جابه‌جایی اعتبارسنجی کنید.", "File Extension Validation: به نوع MIME اعلام‌شده توسط کاربر اعتماد نکنید و نام فایل را تولید یا پاک‌سازی کنید و از اجرای فایل در مقصد جلوگیری نمایید.", "تمرین کاربردی: یک گردش کار بارگذاری ایمن با بررسی خطا، اندازه، MIME و نام تصادفی بنویسید."],
        "<?php\n// PHP lesson 908: File Extension Validation\n$extension = strtolower(pathinfo('photo.JPG', PATHINFO_EXTENSION));\n$allowed = ['jpg', 'jpeg', 'png', 'gif'];\necho in_array($extension, $allowed, true) ? 'Extension allowed' : 'Extension blocked';",
        "خروجی نمونه:\nExtension allowed\nنکته: نمونهٔ درس «File Extension Validation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های بارگذاری‌شده را خارج از ریشهٔ اجرا یا با تنظیمات وب‌سرور غیرقابل‌اجرا نگه دارید و مجوزها را محدود کنید.",
        "php");

    add(909,
        "MIME Type Validation",
        "این درس به موضوع «MIME Type Validation» در بخش بارگذاری فایل می‌پردازد. ورودی فایل HTML، چند فایل، $_FILES و ساختار و کدهای خطا، بررسی اندازه و پسوند و MIME، finfo، is_uploaded_file و move_uploaded_file، پوشهٔ مقصد، تصویر و سند و نام‌گذاری امن و امنیت بارگذاری را یاد می‌گیرید.",
        ["MIME Type Validation: نوع و اندازه و مقصد فایل را قبل از جابه‌جایی اعتبارسنجی کنید.", "MIME Type Validation: به نوع MIME اعلام‌شده توسط کاربر اعتماد نکنید و نام فایل را تولید یا پاک‌سازی کنید و از اجرای فایل در مقصد جلوگیری نمایید.", "تمرین کاربردی: یک گردش کار بارگذاری ایمن با بررسی خطا، اندازه، MIME و نام تصادفی بنویسید."],
        "<?php\n// PHP lesson 909: MIME Type Validation\n$allowed = ['image/jpeg', 'image/png', 'application/pdf'];\n$mime = 'image/png';\necho in_array($mime, $allowed, true) ? 'MIME allowed' : 'MIME blocked';",
        "خروجی نمونه:\nMIME allowed\nنکته: نمونهٔ درس «MIME Type Validation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های بارگذاری‌شده را خارج از ریشهٔ اجرا یا با تنظیمات وب‌سرور غیرقابل‌اجرا نگه دارید و مجوزها را محدود کنید.",
        "php");

    add(910,
        "finfo_file()",
        "این درس به موضوع «finfo_file()» در بخش بارگذاری فایل می‌پردازد. ورودی فایل HTML، چند فایل، $_FILES و ساختار و کدهای خطا، بررسی اندازه و پسوند و MIME، finfo، is_uploaded_file و move_uploaded_file، پوشهٔ مقصد، تصویر و سند و نام‌گذاری امن و امنیت بارگذاری را یاد می‌گیرید.",
        ["finfo_file(): نوع و اندازه و مقصد فایل را قبل از جابه‌جایی اعتبارسنجی کنید.", "finfo_file(): به نوع MIME اعلام‌شده توسط کاربر اعتماد نکنید و نام فایل را تولید یا پاک‌سازی کنید و از اجرای فایل در مقصد جلوگیری نمایید.", "تمرین کاربردی: یک گردش کار بارگذاری ایمن با بررسی خطا، اندازه، MIME و نام تصادفی بنویسید."],
        "<?php\n// PHP lesson 910: finfo_file()\n$file = tempnam(sys_get_temp_dir(), 'php-mime-');\nfile_put_contents($file, 'PHP plain text');\n$finfo = finfo_open(FILEINFO_MIME_TYPE);\n$mime = finfo_file($finfo, $file);\necho str_starts_with($mime, 'text/') ? 'Text MIME detected' : $mime;\nunlink($file);",
        "خروجی نمونه:\nText MIME detected\nنکته: نمونهٔ درس «finfo_file()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های بارگذاری‌شده را خارج از ریشهٔ اجرا یا با تنظیمات وب‌سرور غیرقابل‌اجرا نگه دارید و مجوزها را محدود کنید.",
        "php");

    add(911,
        "is_uploaded_file()",
        "این درس به موضوع «is_uploaded_file()» در بخش بارگذاری فایل می‌پردازد. ورودی فایل HTML، چند فایل، $_FILES و ساختار و کدهای خطا، بررسی اندازه و پسوند و MIME، finfo، is_uploaded_file و move_uploaded_file، پوشهٔ مقصد، تصویر و سند و نام‌گذاری امن و امنیت بارگذاری را یاد می‌گیرید.",
        ["is_uploaded_file(): نوع و اندازه و مقصد فایل را قبل از جابه‌جایی اعتبارسنجی کنید.", "is_uploaded_file(): به نوع MIME اعلام‌شده توسط کاربر اعتماد نکنید و نام فایل را تولید یا پاک‌سازی کنید و از اجرای فایل در مقصد جلوگیری نمایید.", "تمرین کاربردی: یک گردش کار بارگذاری ایمن با بررسی خطا، اندازه، MIME و نام تصادفی بنویسید."],
        "<?php\n// PHP lesson 911: is_uploaded_file()\n$file = tempnam(sys_get_temp_dir(), 'php-upload-');\necho is_uploaded_file($file) ? 'HTTP upload' : 'Not an HTTP upload';\nunlink($file);",
        "خروجی نمونه:\nNot an HTTP upload\nنکته: نمونهٔ درس «is_uploaded_file()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های بارگذاری‌شده را خارج از ریشهٔ اجرا یا با تنظیمات وب‌سرور غیرقابل‌اجرا نگه دارید و مجوزها را محدود کنید.",
        "php");

    add(912,
        "move_uploaded_file()",
        "این درس به موضوع «move_uploaded_file()» در بخش بارگذاری فایل می‌پردازد. ورودی فایل HTML، چند فایل، $_FILES و ساختار و کدهای خطا، بررسی اندازه و پسوند و MIME، finfo، is_uploaded_file و move_uploaded_file، پوشهٔ مقصد، تصویر و سند و نام‌گذاری امن و امنیت بارگذاری را یاد می‌گیرید.",
        ["move_uploaded_file(): نوع و اندازه و مقصد فایل را قبل از جابه‌جایی اعتبارسنجی کنید.", "move_uploaded_file(): به نوع MIME اعلام‌شده توسط کاربر اعتماد نکنید و نام فایل را تولید یا پاک‌سازی کنید و از اجرای فایل در مقصد جلوگیری نمایید.", "تمرین کاربردی: یک گردش کار بارگذاری ایمن با بررسی خطا، اندازه، MIME و نام تصادفی بنویسید."],
        "<?php\n// PHP lesson 912: move_uploaded_file()\n$file = tempnam(sys_get_temp_dir(), 'php-move-');\nif (is_uploaded_file($file)) {\n    move_uploaded_file($file, sys_get_temp_dir() . '/moved.txt');\n} else {\n    echo 'move_uploaded_file requires a real HTTP upload';\n}\nunlink($file);",
        "خروجی نمونه:\nmove_uploaded_file requires a real HTTP upload\nنکته: نمونهٔ درس «move_uploaded_file()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های بارگذاری‌شده را خارج از ریشهٔ اجرا یا با تنظیمات وب‌سرور غیرقابل‌اجرا نگه دارید و مجوزها را محدود کنید.",
        "php");

    add(913,
        "Temporary Upload Files",
        "این درس به موضوع «Temporary Upload Files» در بخش بارگذاری فایل می‌پردازد. ورودی فایل HTML، چند فایل، $_FILES و ساختار و کدهای خطا، بررسی اندازه و پسوند و MIME، finfo، is_uploaded_file و move_uploaded_file، پوشهٔ مقصد، تصویر و سند و نام‌گذاری امن و امنیت بارگذاری را یاد می‌گیرید.",
        ["Temporary Upload Files: نوع و اندازه و مقصد فایل را قبل از جابه‌جایی اعتبارسنجی کنید.", "Temporary Upload Files: به نوع MIME اعلام‌شده توسط کاربر اعتماد نکنید و نام فایل را تولید یا پاک‌سازی کنید و از اجرای فایل در مقصد جلوگیری نمایید.", "تمرین کاربردی: یک گردش کار بارگذاری ایمن با بررسی خطا، اندازه، MIME و نام تصادفی بنویسید."],
        "<?php\n// PHP lesson 913: Temporary Upload Files\n$_FILES['file'] = ['tmp_name' => '/tmp/phpXYZ', 'error' => UPLOAD_ERR_OK];\n$tmp = $_FILES['file']['tmp_name'];\necho ($tmp !== '' && $_FILES['file']['error'] === UPLOAD_ERR_OK) ? 'Temporary upload path available' : 'Missing temporary file';",
        "خروجی نمونه:\nTemporary upload path available\nنکته: نمونهٔ درس «Temporary Upload Files» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های بارگذاری‌شده را خارج از ریشهٔ اجرا یا با تنظیمات وب‌سرور غیرقابل‌اجرا نگه دارید و مجوزها را محدود کنید.",
        "php");

    add(914,
        "Upload Directory Configuration",
        "این درس به موضوع «Upload Directory Configuration» در بخش بارگذاری فایل می‌پردازد. ورودی فایل HTML، چند فایل، $_FILES و ساختار و کدهای خطا، بررسی اندازه و پسوند و MIME، finfo، is_uploaded_file و move_uploaded_file، پوشهٔ مقصد، تصویر و سند و نام‌گذاری امن و امنیت بارگذاری را یاد می‌گیرید.",
        ["Upload Directory Configuration: نوع و اندازه و مقصد فایل را قبل از جابه‌جایی اعتبارسنجی کنید.", "Upload Directory Configuration: به نوع MIME اعلام‌شده توسط کاربر اعتماد نکنید و نام فایل را تولید یا پاک‌سازی کنید و از اجرای فایل در مقصد جلوگیری نمایید.", "تمرین کاربردی: یک گردش کار بارگذاری ایمن با بررسی خطا، اندازه، MIME و نام تصادفی بنویسید."],
        "<?php\n// PHP lesson 914: Upload Directory Configuration\n$dir = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'php-upload-dir-' . uniqid();\nif (!is_dir($dir)) { mkdir($dir, 0755, true); }\necho is_dir($dir) ? 'Upload directory configured' : 'Directory missing';\nrmdir($dir);",
        "خروجی نمونه:\nUpload directory configured\nنکته: نمونهٔ درس «Upload Directory Configuration» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های بارگذاری‌شده را خارج از ریشهٔ اجرا یا با تنظیمات وب‌سرور غیرقابل‌اجرا نگه دارید و مجوزها را محدود کنید.",
        "php");

    add(915,
        "Uploading Images",
        "این درس به موضوع «Uploading Images» در بخش بارگذاری فایل می‌پردازد. ورودی فایل HTML، چند فایل، $_FILES و ساختار و کدهای خطا، بررسی اندازه و پسوند و MIME، finfo، is_uploaded_file و move_uploaded_file، پوشهٔ مقصد، تصویر و سند و نام‌گذاری امن و امنیت بارگذاری را یاد می‌گیرید.",
        ["Uploading Images: نوع و اندازه و مقصد فایل را قبل از جابه‌جایی اعتبارسنجی کنید.", "Uploading Images: به نوع MIME اعلام‌شده توسط کاربر اعتماد نکنید و نام فایل را تولید یا پاک‌سازی کنید و از اجرای فایل در مقصد جلوگیری نمایید.", "تمرین کاربردی: یک گردش کار بارگذاری ایمن با بررسی خطا، اندازه، MIME و نام تصادفی بنویسید."],
        "<?php\n// PHP lesson 915: Uploading Images\n$_FILES['image'] = ['name' => 'photo.jpg', 'type' => 'image/jpeg', 'size' => 2048, 'error' => UPLOAD_ERR_OK];\n$ok = str_starts_with($_FILES['image']['type'], 'image/') && $_FILES['image']['error'] === UPLOAD_ERR_OK;\necho $ok ? 'Image upload accepted' : 'Image upload rejected';",
        "خروجی نمونه:\nImage upload accepted\nنکته: نمونهٔ درس «Uploading Images» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های بارگذاری‌شده را خارج از ریشهٔ اجرا یا با تنظیمات وب‌سرور غیرقابل‌اجرا نگه دارید و مجوزها را محدود کنید.",
        "php");

    add(916,
        "Uploading Documents",
        "این درس به موضوع «Uploading Documents» در بخش بارگذاری فایل می‌پردازد. ورودی فایل HTML، چند فایل، $_FILES و ساختار و کدهای خطا، بررسی اندازه و پسوند و MIME، finfo، is_uploaded_file و move_uploaded_file، پوشهٔ مقصد، تصویر و سند و نام‌گذاری امن و امنیت بارگذاری را یاد می‌گیرید.",
        ["Uploading Documents: نوع و اندازه و مقصد فایل را قبل از جابه‌جایی اعتبارسنجی کنید.", "Uploading Documents: به نوع MIME اعلام‌شده توسط کاربر اعتماد نکنید و نام فایل را تولید یا پاک‌سازی کنید و از اجرای فایل در مقصد جلوگیری نمایید.", "تمرین کاربردی: یک گردش کار بارگذاری ایمن با بررسی خطا، اندازه، MIME و نام تصادفی بنویسید."],
        "<?php\n// PHP lesson 916: Uploading Documents\n$_FILES['doc'] = ['name' => 'report.pdf', 'type' => 'application/pdf', 'size' => 4096, 'error' => UPLOAD_ERR_OK];\n$ok = $_FILES['doc']['type'] === 'application/pdf' && $_FILES['doc']['error'] === UPLOAD_ERR_OK;\necho $ok ? 'Document upload accepted' : 'Document upload rejected';",
        "خروجی نمونه:\nDocument upload accepted\nنکته: نمونهٔ درس «Uploading Documents» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های بارگذاری‌شده را خارج از ریشهٔ اجرا یا با تنظیمات وب‌سرور غیرقابل‌اجرا نگه دارید و مجوزها را محدود کنید.",
        "php");

    add(917,
        "Uploading Multiple Files",
        "این درس به موضوع «Uploading Multiple Files» در بخش بارگذاری فایل می‌پردازد. ورودی فایل HTML، چند فایل، $_FILES و ساختار و کدهای خطا، بررسی اندازه و پسوند و MIME، finfo، is_uploaded_file و move_uploaded_file، پوشهٔ مقصد، تصویر و سند و نام‌گذاری امن و امنیت بارگذاری را یاد می‌گیرید.",
        ["Uploading Multiple Files: نوع و اندازه و مقصد فایل را قبل از جابه‌جایی اعتبارسنجی کنید.", "Uploading Multiple Files: به نوع MIME اعلام‌شده توسط کاربر اعتماد نکنید و نام فایل را تولید یا پاک‌سازی کنید و از اجرای فایل در مقصد جلوگیری نمایید.", "تمرین کاربردی: یک گردش کار بارگذاری ایمن با بررسی خطا، اندازه، MIME و نام تصادفی بنویسید."],
        "<?php\n// PHP lesson 917: Uploading Multiple Files\n$_FILES['photos'] = ['name' => ['one.jpg', 'two.jpg'], 'tmp_name' => ['/tmp/1', '/tmp/2'], 'error' => [UPLOAD_ERR_OK, UPLOAD_ERR_OK], 'size' => [100, 200]];\necho count($_FILES['photos']['name']) . ' files uploaded';",
        "خروجی نمونه:\n2 files uploaded\nنکته: نمونهٔ درس «Uploading Multiple Files» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های بارگذاری‌شده را خارج از ریشهٔ اجرا یا با تنظیمات وب‌سرور غیرقابل‌اجرا نگه دارید و مجوزها را محدود کنید.",
        "php");

    add(918,
        "Secure File Naming",
        "این درس به موضوع «Secure File Naming» در بخش بارگذاری فایل می‌پردازد. ورودی فایل HTML، چند فایل، $_FILES و ساختار و کدهای خطا، بررسی اندازه و پسوند و MIME، finfo، is_uploaded_file و move_uploaded_file، پوشهٔ مقصد، تصویر و سند و نام‌گذاری امن و امنیت بارگذاری را یاد می‌گیرید.",
        ["Secure File Naming: نوع و اندازه و مقصد فایل را قبل از جابه‌جایی اعتبارسنجی کنید.", "Secure File Naming: به نوع MIME اعلام‌شده توسط کاربر اعتماد نکنید و نام فایل را تولید یا پاک‌سازی کنید و از اجرای فایل در مقصد جلوگیری نمایید.", "تمرین کاربردی: یک گردش کار بارگذاری ایمن با بررسی خطا، اندازه، MIME و نام تصادفی بنویسید."],
        "<?php\n// PHP lesson 918: Secure File Naming\n$original = '../../My Photo (1).JPG';\n$extension = strtolower(pathinfo($original, PATHINFO_EXTENSION));\n$safeName = bin2hex(random_bytes(8)) . '.' . $extension;\necho (bool) preg_match('/^[a-f0-9]{16}\\.jpg$/', $safeName) ? 'Safe random filename generated' : 'Invalid name';",
        "خروجی نمونه:\nSafe random filename generated\nنکته: نمونهٔ درس «Secure File Naming» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های بارگذاری‌شده را خارج از ریشهٔ اجرا یا با تنظیمات وب‌سرور غیرقابل‌اجرا نگه دارید و مجوزها را محدود کنید.",
        "php");

    add(919,
        "Upload Security",
        "این درس به موضوع «Upload Security» در بخش بارگذاری فایل می‌پردازد. ورودی فایل HTML، چند فایل، $_FILES و ساختار و کدهای خطا، بررسی اندازه و پسوند و MIME، finfo، is_uploaded_file و move_uploaded_file، پوشهٔ مقصد، تصویر و سند و نام‌گذاری امن و امنیت بارگذاری را یاد می‌گیرید.",
        ["Upload Security: نوع و اندازه و مقصد فایل را قبل از جابه‌جایی اعتبارسنجی کنید.", "Upload Security: به نوع MIME اعلام‌شده توسط کاربر اعتماد نکنید و نام فایل را تولید یا پاک‌سازی کنید و از اجرای فایل در مقصد جلوگیری نمایید.", "تمرین کاربردی: یک گردش کار بارگذاری ایمن با بررسی خطا، اندازه، MIME و نام تصادفی بنویسید."],
        "<?php\n// PHP lesson 919: Upload Security\n$extension = strtolower(pathinfo('shell.php', PATHINFO_EXTENSION));\n$allowed = ['jpg', 'png', 'pdf'];\necho in_array($extension, $allowed, true) ? 'Upload allowed' : 'Upload blocked';",
        "خروجی نمونه:\nUpload blocked\nنکته: نمونهٔ درس «Upload Security» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های بارگذاری‌شده را خارج از ریشهٔ اجرا یا با تنظیمات وب‌سرور غیرقابل‌اجرا نگه دارید و مجوزها را محدود کنید.",
        "php");

    add(920,
        "File Upload Best Practices",
        "این درس به موضوع «File Upload Best Practices» در بخش بارگذاری فایل می‌پردازد. ورودی فایل HTML، چند فایل، $_FILES و ساختار و کدهای خطا، بررسی اندازه و پسوند و MIME، finfo، is_uploaded_file و move_uploaded_file، پوشهٔ مقصد، تصویر و سند و نام‌گذاری امن و امنیت بارگذاری را یاد می‌گیرید.",
        ["File Upload Best Practices: نوع و اندازه و مقصد فایل را قبل از جابه‌جایی اعتبارسنجی کنید.", "File Upload Best Practices: به نوع MIME اعلام‌شده توسط کاربر اعتماد نکنید و نام فایل را تولید یا پاک‌سازی کنید و از اجرای فایل در مقصد جلوگیری نمایید.", "تمرین کاربردی: یک گردش کار بارگذاری ایمن با بررسی خطا، اندازه، MIME و نام تصادفی بنویسید."],
        "<?php\n// PHP lesson 920: File Upload Best Practices\n$checks = ['Error code checked', 'Size validated', 'Extension checked', 'MIME verified', 'Random name generated'];\necho implode('; ', $checks);",
        "خروجی نمونه:\nError code checked; Size validated; Extension checked; MIME verified; Random name generated\nنکته: نمونهٔ درس «File Upload Best Practices» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های بارگذاری‌شده را خارج از ریشهٔ اجرا یا با تنظیمات وب‌سرور غیرقابل‌اجرا نگه دارید و مجوزها را محدود کنید.",
        "php");

})();
