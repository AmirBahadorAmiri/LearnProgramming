(function () {
    const add = phpGroup("37. PHP File Streams and Directory Operations");

    add(871,
        "File Streams",
        "این درس به موضوع «File Streams» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["File Streams: حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "File Streams: فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 871: File Streams\n$stream = fopen('php://memory', 'r+');\nfwrite($stream, 'stream');\nrewind($stream);\necho fread($stream, 6);\nfclose($stream);",
        "خروجی نمونه:\nstream\nنکته: نمونهٔ درس «File Streams» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(872,
        "fopen()",
        "این درس به موضوع «fopen()» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["fopen(): حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "fopen(): فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 872: fopen()\n$file = tempnam(sys_get_temp_dir(), 'php-fopen-');\n$handle = fopen($file, 'w');\necho is_resource($handle) ? 'File opened' : 'Failed';\nfclose($handle);\nunlink($file);",
        "خروجی نمونه:\nFile opened\nنکته: نمونهٔ درس «fopen()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(873,
        "fclose()",
        "این درس به موضوع «fclose()» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["fclose(): حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "fclose(): فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 873: fclose()\n$file = tempnam(sys_get_temp_dir(), 'php-fclose-');\n$handle = fopen($file, 'r');\nfclose($handle);\necho 'File closed';\nunlink($file);",
        "خروجی نمونه:\nFile closed\nنکته: نمونهٔ درس «fclose()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(874,
        "fread()",
        "این درس به موضوع «fread()» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["fread(): حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "fread(): فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 874: fread()\n$file = tempnam(sys_get_temp_dir(), 'php-fread-');\nfile_put_contents($file, 'PHP');\n$handle = fopen($file, 'r');\necho fread($handle, 3);\nfclose($handle);\nunlink($file);",
        "خروجی نمونه:\nPHP\nنکته: نمونهٔ درس «fread()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(875,
        "fwrite()",
        "این درس به موضوع «fwrite()» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["fwrite(): حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "fwrite(): فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 875: fwrite()\n$file = tempnam(sys_get_temp_dir(), 'php-fwrite-');\n$handle = fopen($file, 'w');\necho fwrite($handle, 'Hello');\nfclose($handle);\nunlink($file);",
        "خروجی نمونه:\n5\nنکته: نمونهٔ درس «fwrite()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(876,
        "file_get_contents()",
        "این درس به موضوع «file_get_contents()» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["file_get_contents(): حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "file_get_contents(): فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 876: file_get_contents()\n$file = tempnam(sys_get_temp_dir(), 'php-get-');\nfile_put_contents($file, 'Contents');\necho file_get_contents($file);\nunlink($file);",
        "خروجی نمونه:\nContents\nنکته: نمونهٔ درس «file_get_contents()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(877,
        "file_put_contents()",
        "این درس به موضوع «file_put_contents()» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["file_put_contents(): حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "file_put_contents(): فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 877: file_put_contents()\n$file = tempnam(sys_get_temp_dir(), 'php-put-');\nfile_put_contents($file, 'Saved');\necho file_get_contents($file);\nunlink($file);",
        "خروجی نمونه:\nSaved\nنکته: نمونهٔ درس «file_put_contents()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(878,
        "fgets()",
        "این درس به موضوع «fgets()» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["fgets(): حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "fgets(): فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 878: fgets()\n$file = tempnam(sys_get_temp_dir(), 'php-fgets-');\nfile_put_contents($file, \"first\\nsecond\\n\");\n$handle = fopen($file, 'r');\necho trim(fgets($handle)) . ' / ' . trim(fgets($handle));\nfclose($handle);\nunlink($file);",
        "خروجی نمونه:\nfirst / second\nنکته: نمونهٔ درس «fgets()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(879,
        "fgetc()",
        "این درس به موضوع «fgetc()» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["fgetc(): حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "fgetc(): فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 879: fgetc()\n$file = tempnam(sys_get_temp_dir(), 'php-fgetc-');\nfile_put_contents($file, 'PHP');\n$handle = fopen($file, 'r');\necho fgetc($handle);\nfclose($handle);\nunlink($file);",
        "خروجی نمونه:\nP\nنکته: نمونهٔ درس «fgetc()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(880,
        "fgetcsv()",
        "این درس به موضوع «fgetcsv()» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["fgetcsv(): حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "fgetcsv(): فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 880: fgetcsv()\n$stream = fopen('php://memory', 'r+');\nfwrite($stream, \"PHP,8\\n\");\nrewind($stream);\necho implode(' / ', fgetcsv($stream, null, ',', '\"', '\\\\'));\nfclose($stream);",
        "خروجی نمونه:\nPHP / 8\nنکته: نمونهٔ درس «fgetcsv()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(881,
        "fputcsv()",
        "این درس به موضوع «fputcsv()» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["fputcsv(): حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "fputcsv(): فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 881: fputcsv()\n$stream = fopen('php://memory', 'r+');\nfputcsv($stream, ['PHP', '8'], ',', '\"', '\\\\');\nrewind($stream);\necho trim((string) stream_get_contents($stream));\nfclose($stream);",
        "خروجی نمونه:\nPHP,8\nنکته: نمونهٔ درس «fputcsv()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(882,
        "feof()",
        "این درس به موضوع «feof()» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["feof(): حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "feof(): فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 882: feof()\n$file = tempnam(sys_get_temp_dir(), 'php-feof-');\nfile_put_contents($file, 'abc');\n$handle = fopen($file, 'r');\nwhile (!feof($handle)) { $line = fread($handle, 2); echo $line; }\nfclose($handle);\nunlink($file);",
        "خروجی نمونه:\nabc\nنکته: نمونهٔ درس «feof()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(883,
        "rewind()",
        "این درس به موضوع «rewind()» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["rewind(): حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "rewind(): فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 883: rewind()\n$stream = fopen('php://memory', 'r+');\nfwrite($stream, 'PHP');\nrewind($stream);\necho fread($stream, 2);\nrewind($stream);\necho ' / ' . fread($stream, 2);\nfclose($stream);",
        "خروجی نمونه:\nPH / PH\nنکته: نمونهٔ درس «rewind()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(884,
        "fseek()",
        "این درس به موضوع «fseek()» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["fseek(): حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "fseek(): فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 884: fseek()\n$stream = fopen('php://memory', 'r+');\nfwrite($stream, 'HelloPHP');\nfseek($stream, 5);\necho ftell($stream) . ': ' . fread($stream, 3);\nfclose($stream);",
        "خروجی نمونه:\n5: PHP\nنکته: نمونهٔ درس «fseek()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(885,
        "ftell()",
        "این درس به موضوع «ftell()» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["ftell(): حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "ftell(): فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 885: ftell()\n$stream = fopen('php://memory', 'r+');\nfwrite($stream, 'HelloPHP');\nfseek($stream, 5);\necho ftell($stream) . ': ' . fread($stream, 3);\nfclose($stream);",
        "خروجی نمونه:\n5: PHP\nنکته: نمونهٔ درس «ftell()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(886,
        "fflush()",
        "این درس به موضوع «fflush()» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["fflush(): حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "fflush(): فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 886: fflush()\n$file = tempnam(sys_get_temp_dir(), 'php-flush-');\n$handle = fopen($file, 'w');\nfwrite($handle, 'flushed');\nfflush($handle);\necho filesize($file);\nfclose($handle);\nunlink($file);",
        "خروجی نمونه:\n7\nنکته: نمونهٔ درس «fflush()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(887,
        "flock()",
        "این درس به موضوع «flock()» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["flock(): حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "flock(): فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 887: flock()\n$file = tempnam(sys_get_temp_dir(), 'php-lock-');\n$handle = fopen($file, 'c');\n$locked = flock($handle, LOCK_EX);\necho $locked ? 'Lock acquired' : 'Lock failed';\nflock($handle, LOCK_UN);\nfclose($handle);\nunlink($file);",
        "خروجی نمونه:\nLock acquired\nنکته: نمونهٔ درس «flock()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(888,
        "File Locking",
        "این درس به موضوع «File Locking» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["File Locking: حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "File Locking: فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 888: File Locking\n$file = tempnam(sys_get_temp_dir(), 'php-lock2-');\n$handle = fopen($file, 'c');\nflock($handle, LOCK_EX);\nfwrite($handle, 'safe');\nflock($handle, LOCK_UN);\nfclose($handle);\necho file_get_contents($file);\nunlink($file);",
        "خروجی نمونه:\nsafe\nنکته: نمونهٔ درس «File Locking» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(889,
        "Temporary Files",
        "این درس به موضوع «Temporary Files» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["Temporary Files: حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "Temporary Files: فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 889: Temporary Files\n$file = tempnam(sys_get_temp_dir(), 'php-temp-');\nfile_put_contents($file, 'temporary');\n$content = file_get_contents($file);\nunlink($file);\necho $content . ' / ' . (!file_exists($file) ? 'removed' : 'left');",
        "خروجی نمونه:\ntemporary / removed\nنکته: نمونهٔ درس «Temporary Files» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(890,
        "tmpfile()",
        "این درس به موضوع «tmpfile()» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["tmpfile(): حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "tmpfile(): فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 890: tmpfile()\n$handle = tmpfile();\nfwrite($handle, 'PHP');\nrewind($handle);\necho fread($handle, 3);\nfclose($handle);",
        "خروجی نمونه:\nPHP\nنکته: نمونهٔ درس «tmpfile()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(891,
        "tempnam()",
        "این درس به موضوع «tempnam()» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["tempnam(): حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "tempnam(): فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 891: tempnam()\n$file = tempnam(sys_get_temp_dir(), 'php-');\necho $file !== false && is_file($file) ? 'Temporary file created' : 'Failed';\nif ($file) { unlink($file); }",
        "خروجی نمونه:\nTemporary file created\nنکته: نمونهٔ درس «tempnam()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(892,
        "Directory Iteration",
        "این درس به موضوع «Directory Iteration» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["Directory Iteration: حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "Directory Iteration: فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 892: Directory Iteration\n$dir = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'php-iter-' . uniqid();\nmkdir($dir);\nfile_put_contents($dir . '/a.txt', 'a');\nfile_put_contents($dir . '/b.txt', 'b');\n$files = [];\nforeach (new DirectoryIterator($dir) as $entry) {\n    if (!$entry->isDot()) { $files[] = $entry->getFilename(); }\n}\nsort($files);\necho implode(', ', $files);\nunlink($dir . '/a.txt');\nunlink($dir . '/b.txt');\nrmdir($dir);",
        "خروجی نمونه:\na.txt, b.txt\nنکته: نمونهٔ درس «Directory Iteration» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(893,
        "DirectoryIterator",
        "این درس به موضوع «DirectoryIterator» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["DirectoryIterator: حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "DirectoryIterator: فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 893: DirectoryIterator\n$dir = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'php-di-' . uniqid();\nmkdir($dir);\nfile_put_contents($dir . '/file.txt', 'x');\n$name = '';\nforeach (new DirectoryIterator($dir) as $entry) {\n    if ($entry->isFile()) { $name = $entry->getFilename(); }\n}\necho $name;\nunlink($dir . '/file.txt');\nrmdir($dir);",
        "خروجی نمونه:\nfile.txt\nنکته: نمونهٔ درس «DirectoryIterator» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(894,
        "RecursiveDirectoryIterator",
        "این درس به موضوع «RecursiveDirectoryIterator» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["RecursiveDirectoryIterator: حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "RecursiveDirectoryIterator: فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 894: RecursiveDirectoryIterator\n$root = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'php-rec-' . uniqid();\nmkdir($root . '/sub', 0777, true);\nfile_put_contents($root . '/sub/file.txt', 'x');\n$iterator = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($root, FilesystemIterator::SKIP_DOTS));\n$names = [];\nforeach ($iterator as $file) {\n    if ($file->isFile()) { $names[] = $file->getFilename(); }\n}\necho implode(', ', $names);\nunlink($root . '/sub/file.txt');\nrmdir($root . '/sub');\nrmdir($root);",
        "خروجی نمونه:\nfile.txt\nنکته: نمونهٔ درس «RecursiveDirectoryIterator» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(895,
        "RecursiveIteratorIterator",
        "این درس به موضوع «RecursiveIteratorIterator» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["RecursiveIteratorIterator: حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "RecursiveIteratorIterator: فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 895: RecursiveIteratorIterator\n$root = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'php-rec-' . uniqid();\nmkdir($root . '/sub', 0777, true);\nfile_put_contents($root . '/sub/file.txt', 'x');\n$iterator = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($root, FilesystemIterator::SKIP_DOTS));\n$names = [];\nforeach ($iterator as $file) {\n    if ($file->isFile()) { $names[] = $file->getFilename(); }\n}\necho implode(', ', $names);\nunlink($root . '/sub/file.txt');\nrmdir($root . '/sub');\nrmdir($root);",
        "خروجی نمونه:\nfile.txt\nنکته: نمونهٔ درس «RecursiveIteratorIterator» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(896,
        "Filesystem Iterator",
        "این درس به موضوع «Filesystem Iterator» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["Filesystem Iterator: حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "Filesystem Iterator: فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 896: Filesystem Iterator\n$dir = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'php-fs-' . uniqid();\nmkdir($dir);\nfile_put_contents($dir . '/a.txt', 'a');\nfile_put_contents($dir . '/b.txt', 'b');\n$count = 0;\nforeach (new FilesystemIterator($dir, FilesystemIterator::SKIP_DOTS) as $file) { $count++; }\necho $count . ' files';\nunlink($dir . '/a.txt');\nunlink($dir . '/b.txt');\nrmdir($dir);",
        "خروجی نمونه:\n2 files\nنکته: نمونهٔ درس «Filesystem Iterator» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(897,
        "File System Security",
        "این درس به موضوع «File System Security» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["File System Security: حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "File System Security: فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 897: File System Security\n$requested = '../../etc/passwd';\n$safeName = basename($requested);\necho str_contains($requested, '..') ? 'Path traversal blocked: ' . $safeName : 'Safe path';",
        "خروجی نمونه:\nPath traversal blocked: passwd\nنکته: نمونهٔ درس «File System Security» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(898,
        "Symbolic Links",
        "این درس به موضوع «Symbolic Links» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["Symbolic Links: حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "Symbolic Links: فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 898: Symbolic Links\n$dir = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'php-link-' . uniqid();\nmkdir($dir);\n$file = $dir . '/target.txt';\nfile_put_contents($file, 'target');\nsymlink($file, $dir . '/link.txt');\necho is_link($dir . '/link.txt') ? 'Symbolic link created' : 'Failed';\nunlink($dir . '/link.txt');\nunlink($file);\nrmdir($dir);",
        "خروجی نمونه:\nSymbolic link created\nنکته: نمونهٔ درس «Symbolic Links» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(899,
        "File Upload Directory Management",
        "این درس به موضوع «File Upload Directory Management» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["File Upload Directory Management: حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "File Upload Directory Management: فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 899: File Upload Directory Management\n$dir = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'php-uploads-' . uniqid();\nif (!is_dir($dir)) { mkdir($dir, 0755, true); }\necho is_dir($dir) && is_writable($dir) ? 'Upload directory ready' : 'Not writable';\nrmdir($dir);",
        "خروجی نمونه:\nUpload directory ready\nنکته: نمونهٔ درس «File Upload Directory Management» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

    add(900,
        "File Handling Best Practices",
        "این درس به موضوع «File Handling Best Practices» در بخش جریان‌های فایل و پوشه‌ها می‌پردازد. Streamها، fopen و fclose و fread و fwrite و file_get_contents و file_put_contents و fgets و fgetc و fgetcsv و fputcsv و feof و rewind و fseek و ftell و fflush و flock و فایل‌های موقت و پیمایش پوشه با DirectoryIterator و RecursiveIteratorIterator و مجوزها و symlink را یاد می‌گیرید.",
        ["File Handling Best Practices: حالت باز کردن فایل و نحوهٔ بستن و آزادسازی منابع را مشخص کنید.", "File Handling Best Practices: فایل را در try/finally یا با مدیریت خطا ببندید و در نوشتن همزمان از flock استفاده کنید.", "تمرین کاربردی: یک فایل موقت را باز کنید، چند خط بنویسید، با seek و tell جابه‌جا شوید و آن را ببندید."],
        "<?php\n// PHP lesson 900: File Handling Best Practices\n$file = tempnam(sys_get_temp_dir(), 'php-safe-');\n$handle = fopen($file, 'w');\ntry {\n    fwrite($handle, 'safe close');\n} finally {\n    fclose($handle);\n}\necho file_get_contents($file);\nunlink($file);",
        "خروجی نمونه:\nsafe close\nنکته: نمونهٔ درس «File Handling Best Practices» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "با فایل‌های بزرگ به‌صورت جریانی کار کنید و هرگز دادهٔ نامعتمد را در مسیر یا نام فایل موقت قرار ندهید.",
        "php");

})();
