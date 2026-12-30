(function () {
    const add = rGroup("37. R Interoperability and Application Development");

    add(1581, "R Interoperability", "R Interoperability یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["R Interoperability: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در R Interoperability با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# R Interoperability\ncat(\"R connects to native code, Python, Java, web services and databases\\n\")",
        "R connects to native code, Python, Java, web services and databases",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1582, "Calling C from R", "Calling C from R یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Calling C from R: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Calling C from R با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Calling C from R\n# C routine registered as add_c: .Call(\"add_c\", 1L, 2L)\ncat(\"use .Call with registered C routines and PROTECT for R objects\\n\")",
        "use .Call with registered C routines and PROTECT for R objects",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1583, "Calling C++ from R", "Calling C++ from R یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Calling C++ from R: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Calling C++ from R با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Calling C++ from R\n# install.packages(\"Rcpp\")\nlibrary(Rcpp)\ncppFunction(\"int add(int x, int y) { return x + y; }\")\ncat(add(1, 2), \"\\n\")",
        "3",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1584, "Rcpp", "Rcpp یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Rcpp: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Rcpp با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Rcpp\n# install.packages(\"Rcpp\")\nlibrary(Rcpp)\ncppFunction(\"int add(int x, int y) { return x + y; }\")\ncat(add(1, 2), \"\\n\")",
        "3",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1585, "Rcpp Attributes", "Rcpp Attributes یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Rcpp Attributes: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Rcpp Attributes با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Rcpp Attributes\n# install.packages(\"Rcpp\")\nlibrary(Rcpp)\ncppFunction(\"int add(int x, int y) { return x + y; }\")\ncat(add(1, 2), \"\\n\")",
        "3",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1586, "Rcpp Modules", "Rcpp Modules یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Rcpp Modules: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Rcpp Modules با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Rcpp Modules\n# install.packages(\"Rcpp\")\nlibrary(Rcpp)\ncppFunction(\"int add(int x, int y) { return x + y; }\")\ncat(add(1, 2), \"\\n\")",
        "3",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1587, "Writing C Extensions", "Writing C Extensions یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Writing C Extensions: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Writing C Extensions با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Writing C Extensions\n# C routine registered as add_c: .Call(\"add_c\", 1L, 2L)\ncat(\"use .Call with registered C routines and PROTECT for R objects\\n\")",
        "use .Call with registered C routines and PROTECT for R objects",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1588, ".C Interface", ".C Interface یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        [".C Interface: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در .C Interface با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# .C Interface\n# C routine registered as add_c: .Call(\"add_c\", 1L, 2L)\ncat(\"use .Call with registered C routines and PROTECT for R objects\\n\")",
        "use .Call with registered C routines and PROTECT for R objects",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1589, ".Call Interface", ".Call Interface یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        [".Call Interface: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در .Call Interface با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# .Call Interface\n# C routine registered as add_c: .Call(\"add_c\", 1L, 2L)\ncat(\"use .Call with registered C routines and PROTECT for R objects\\n\")",
        "use .Call with registered C routines and PROTECT for R objects",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1590, ".External Interface", ".External Interface یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        [".External Interface: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در .External Interface با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# .External Interface\n# C routine registered as add_c: .Call(\"add_c\", 1L, 2L)\ncat(\"use .Call with registered C routines and PROTECT for R objects\\n\")",
        "use .Call with registered C routines and PROTECT for R objects",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1591, "Foreign Function Interface", "Foreign Function Interface یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Foreign Function Interface: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Foreign Function Interface با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Foreign Function Interface\n# C routine registered as add_c: .Call(\"add_c\", 1L, 2L)\ncat(\"use .Call with registered C routines and PROTECT for R objects\\n\")",
        "use .Call with registered C routines and PROTECT for R objects",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1592, "Calling Python from R", "Calling Python from R یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Calling Python from R: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Calling Python from R با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Calling Python from R\n# install.packages(\"reticulate\")\nlibrary(reticulate)\npy <- import(\"math\")\ncat(py$sqrt(16), \"\\n\")",
        "4",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1593, "reticulate Package", "reticulate Package یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["reticulate Package: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در reticulate Package با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# reticulate Package\n# install.packages(\"reticulate\")\nlibrary(reticulate)\npy <- import(\"math\")\ncat(py$sqrt(16), \"\\n\")",
        "4",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1594, "Python Integration", "Python Integration یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Python Integration: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Python Integration با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Python Integration\n# install.packages(\"reticulate\")\nlibrary(reticulate)\npy <- import(\"math\")\ncat(py$sqrt(16), \"\\n\")",
        "4",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1595, "Calling Java from R", "Calling Java from R یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Calling Java from R: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Calling Java from R با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Calling Java from R\n# install.packages(\"rJava\")\n# library(rJava); .jinit(); .jcall(\"java/lang/System\", \"J\", \"currentTimeMillis\")\ncat(\"rJava bridges R and the JVM\\n\")",
        "rJava bridges R and the JVM",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1596, "rJava", "rJava یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["rJava: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در rJava با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# rJava\n# install.packages(\"rJava\")\n# library(rJava); .jinit(); .jcall(\"java/lang/System\", \"J\", \"currentTimeMillis\")\ncat(\"rJava bridges R and the JVM\\n\")",
        "rJava bridges R and the JVM",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1597, "Calling JavaScript from R", "Calling JavaScript from R یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Calling JavaScript from R: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Calling JavaScript from R با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Calling JavaScript from R\ncat(\"use V8 or htmlwidgets to execute or wrap JavaScript in R\\n\")",
        "use V8 or htmlwidgets to execute or wrap JavaScript in R",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1598, "Web APIs", "Web APIs یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Web APIs: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Web APIs با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Web APIs\n# install.packages(c(\"httr2\", \"curl\"))\nlibrary(httr2)\nreq <- request(\"https://example.com\") |> req_method(\"HEAD\")\ncat(req$method, req$url, \"\\n\")",
        "HEAD https://example.com",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1599, "HTTP Requests", "HTTP Requests یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["HTTP Requests: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در HTTP Requests با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# HTTP Requests\n# install.packages(c(\"httr2\", \"curl\"))\nlibrary(httr2)\nreq <- request(\"https://example.com\") |> req_method(\"HEAD\")\ncat(req$method, req$url, \"\\n\")",
        "HEAD https://example.com",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1600, "httr", "httr یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["httr: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در httr با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# httr\n# install.packages(c(\"httr2\", \"curl\"))\nlibrary(httr2)\nreq <- request(\"https://example.com\") |> req_method(\"HEAD\")\ncat(req$method, req$url, \"\\n\")",
        "HEAD https://example.com",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1601, "httr2", "httr2 یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["httr2: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در httr2 با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# httr2\n# install.packages(c(\"httr2\", \"curl\"))\nlibrary(httr2)\nreq <- request(\"https://example.com\") |> req_method(\"HEAD\")\ncat(req$method, req$url, \"\\n\")",
        "HEAD https://example.com",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1602, "curl Package", "curl Package یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["curl Package: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در curl Package با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# curl Package\n# install.packages(c(\"httr2\", \"curl\"))\nlibrary(httr2)\nreq <- request(\"https://example.com\") |> req_method(\"HEAD\")\ncat(req$method, req$url, \"\\n\")",
        "HEAD https://example.com",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1603, "JSON APIs", "JSON APIs یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["JSON APIs: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در JSON APIs با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# JSON APIs\n# install.packages(\"jsonlite\")\nlibrary(jsonlite)\nx <- fromJSON('{\"status\":\"ok\",\"count\":3}')\ncat(x$status, x$count, \"\\n\")",
        "ok 3",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1604, "REST APIs", "REST APIs یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["REST APIs: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در REST APIs با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# REST APIs\n# install.packages(\"jsonlite\")\nlibrary(jsonlite)\nx <- fromJSON('{\"status\":\"ok\",\"count\":3}')\ncat(x$status, x$count, \"\\n\")",
        "ok 3",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1605, "Web Scraping", "Web Scraping یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Web Scraping: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Web Scraping با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Web Scraping\n# install.packages(\"rvest\")\nlibrary(rvest)\nhtml <- read_html(\"<div class='item'>R</div>\")\ncat(html_text(html_element(html, \".item\")), \"\\n\")",
        "R",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1606, "rvest Package", "rvest Package یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["rvest Package: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در rvest Package با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# rvest Package\n# install.packages(\"rvest\")\nlibrary(rvest)\nhtml <- read_html(\"<div class='item'>R</div>\")\ncat(html_text(html_element(html, \".item\")), \"\\n\")",
        "R",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1607, "XML Parsing", "XML Parsing یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["XML Parsing: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در XML Parsing با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# XML Parsing\nlibrary(xml2)\ndoc <- read_html(\"<p>hello</p>\")\ncat(xml_text(xml_find_first(doc, \"//p\")), \"\\n\")",
        "hello",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1608, "HTML Parsing", "HTML Parsing یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["HTML Parsing: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در HTML Parsing با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# HTML Parsing\nlibrary(xml2)\ndoc <- read_html(\"<p>hello</p>\")\ncat(xml_text(xml_find_first(doc, \"//p\")), \"\\n\")",
        "hello",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1609, "Shiny", "Shiny یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Shiny: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Shiny با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Shiny\n# install.packages(\"shiny\")\nlibrary(shiny)\nui <- fluidPage(numericInput(\"x\", \"X\", 1), textOutput(\"out\"))\nserver <- function(input, output) {}\napp <- shinyApp(ui, server)\ncat(inherits(app, \"shiny.appobj\"), is.function(server), \"\\n\")",
        "TRUE TRUE",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1610, "Shiny Applications", "Shiny Applications یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Shiny Applications: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Shiny Applications با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Shiny Applications\n# install.packages(\"shiny\")\nlibrary(shiny)\nui <- fluidPage(numericInput(\"x\", \"X\", 1), textOutput(\"out\"))\nserver <- function(input, output) {}\napp <- shinyApp(ui, server)\ncat(inherits(app, \"shiny.appobj\"), is.function(server), \"\\n\")",
        "TRUE TRUE",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1611, "Shiny UI", "Shiny UI یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Shiny UI: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Shiny UI با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Shiny UI\n# install.packages(\"shiny\")\nlibrary(shiny)\nui <- fluidPage(numericInput(\"x\", \"X\", 1), textOutput(\"out\"))\nserver <- function(input, output) {}\napp <- shinyApp(ui, server)\ncat(inherits(app, \"shiny.appobj\"), is.function(server), \"\\n\")",
        "TRUE TRUE",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1612, "Shiny Server Logic", "Shiny Server Logic یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Shiny Server Logic: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Shiny Server Logic با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Shiny Server Logic\n# install.packages(\"shiny\")\nlibrary(shiny)\nui <- fluidPage(numericInput(\"x\", \"X\", 1), textOutput(\"out\"))\nserver <- function(input, output) {}\napp <- shinyApp(ui, server)\ncat(inherits(app, \"shiny.appobj\"), is.function(server), \"\\n\")",
        "TRUE TRUE",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1613, "Reactive Programming", "Reactive Programming یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Reactive Programming: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Reactive Programming با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Reactive Programming\n# install.packages(\"shiny\")\nlibrary(shiny)\nui <- fluidPage(numericInput(\"x\", \"X\", 1), textOutput(\"out\"))\nserver <- function(input, output) {}\napp <- shinyApp(ui, server)\ncat(inherits(app, \"shiny.appobj\"), is.function(server), \"\\n\")",
        "TRUE TRUE",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1614, "Reactive Expressions", "Reactive Expressions یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Reactive Expressions: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Reactive Expressions با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Reactive Expressions\n# install.packages(\"shiny\")\nlibrary(shiny)\nui <- fluidPage(numericInput(\"x\", \"X\", 1), textOutput(\"out\"))\nserver <- function(input, output) {}\napp <- shinyApp(ui, server)\ncat(inherits(app, \"shiny.appobj\"), is.function(server), \"\\n\")",
        "TRUE TRUE",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1615, "render Functions", "render Functions یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["render Functions: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در render Functions با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# render Functions\n# install.packages(\"shiny\")\nlibrary(shiny)\nui <- fluidPage(numericInput(\"x\", \"X\", 1), textOutput(\"out\"))\nserver <- function(input, output) {}\napp <- shinyApp(ui, server)\ncat(inherits(app, \"shiny.appobj\"), is.function(server), \"\\n\")",
        "TRUE TRUE",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1616, "Input Controls", "Input Controls یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Input Controls: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Input Controls با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Input Controls\n# install.packages(\"shiny\")\nlibrary(shiny)\nui <- fluidPage(numericInput(\"x\", \"X\", 1), textOutput(\"out\"))\nserver <- function(input, output) {}\napp <- shinyApp(ui, server)\ncat(inherits(app, \"shiny.appobj\"), is.function(server), \"\\n\")",
        "TRUE TRUE",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1617, "Output Controls", "Output Controls یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Output Controls: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Output Controls با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Output Controls\n# install.packages(\"shiny\")\nlibrary(shiny)\nui <- fluidPage(numericInput(\"x\", \"X\", 1), textOutput(\"out\"))\nserver <- function(input, output) {}\napp <- shinyApp(ui, server)\ncat(inherits(app, \"shiny.appobj\"), is.function(server), \"\\n\")",
        "TRUE TRUE",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1618, "Shiny Modules", "Shiny Modules یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Shiny Modules: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Shiny Modules با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Shiny Modules\n# install.packages(\"shiny\")\nlibrary(shiny)\nui <- fluidPage(numericInput(\"x\", \"X\", 1), textOutput(\"out\"))\nserver <- function(input, output) {}\napp <- shinyApp(ui, server)\ncat(inherits(app, \"shiny.appobj\"), is.function(server), \"\\n\")",
        "TRUE TRUE",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1619, "Shiny Deployment", "Shiny Deployment یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Shiny Deployment: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Shiny Deployment با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Shiny Deployment\ncat(\"rsconnect::deployApp() publishes Shiny apps to Posit Connect or shinyapps.io\\n\")",
        "rsconnect::deployApp() publishes Shiny apps to Posit Connect or shinyapps.io",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1620, "Plumber", "Plumber یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Plumber: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Plumber با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Plumber\n# install.packages(\"plumber\")\nlibrary(plumber)\npr <- Plumber$new()\npr$handle(\"GET\", \"/health\", function() list(status = \"ok\"))\ncat(inherits(pr, \"Plumber\"), \"\\n\")",
        "TRUE",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1621, "R APIs", "R APIs یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["R APIs: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در R APIs با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# R APIs\n# install.packages(\"plumber\")\nlibrary(plumber)\npr <- Plumber$new()\npr$handle(\"GET\", \"/health\", function() list(status = \"ok\"))\ncat(inherits(pr, \"Plumber\"), \"\\n\")",
        "TRUE",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1622, "R Markdown", "R Markdown یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["R Markdown: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در R Markdown با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# R Markdown\n# install.packages(\"knitr\")\nlibrary(knitr)\ncat(is.function(knit), is.function(knit_child), \"\\n\")",
        "TRUE TRUE",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1623, "Quarto Documents", "Quarto Documents یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Quarto Documents: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Quarto Documents با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Quarto Documents\n# install.packages(\"quarto\")\ncat(\"quarto::quarto_render() renders qmd reports and websites\\n\")",
        "quarto::quarto_render() renders qmd reports and websites",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1624, "Parameterized Reports", "Parameterized Reports یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Parameterized Reports: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Parameterized Reports با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Parameterized Reports\n# install.packages(\"knitr\")\nlibrary(knitr)\ncat(is.function(knit), is.function(knit_child), \"\\n\")",
        "TRUE TRUE",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1625, "knitr", "knitr یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["knitr: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در knitr با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# knitr\n# install.packages(\"knitr\")\nlibrary(knitr)\ncat(is.function(knit), is.function(knit_child), \"\\n\")",
        "TRUE TRUE",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1626, "rmarkdown", "rmarkdown یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["rmarkdown: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در rmarkdown با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# rmarkdown\n# install.packages(c(\"rmarkdown\", \"bookdown\", \"blogdown\", \"flexdashboard\"))\ncat(\"rmarkdown, bookdown, blogdown and flexdashboard extend R reports to books, blogs and dashboards\\n\")",
        "rmarkdown, bookdown, blogdown and flexdashboard extend R reports to books, blogs and dashboards",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1627, "Bookdown", "Bookdown یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Bookdown: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Bookdown با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Bookdown\n# install.packages(c(\"rmarkdown\", \"bookdown\", \"blogdown\", \"flexdashboard\"))\ncat(\"rmarkdown, bookdown, blogdown and flexdashboard extend R reports to books, blogs and dashboards\\n\")",
        "rmarkdown, bookdown, blogdown and flexdashboard extend R reports to books, blogs and dashboards",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1628, "Blogdown", "Blogdown یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Blogdown: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Blogdown با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Blogdown\n# install.packages(c(\"rmarkdown\", \"bookdown\", \"blogdown\", \"flexdashboard\"))\ncat(\"rmarkdown, bookdown, blogdown and flexdashboard extend R reports to books, blogs and dashboards\\n\")",
        "rmarkdown, bookdown, blogdown and flexdashboard extend R reports to books, blogs and dashboards",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1629, "Flexdashboard", "Flexdashboard یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["Flexdashboard: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در Flexdashboard با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# Flexdashboard\n# install.packages(c(\"rmarkdown\", \"bookdown\", \"blogdown\", \"flexdashboard\"))\ncat(\"rmarkdown, bookdown, blogdown and flexdashboard extend R reports to books, blogs and dashboards\\n\")",
        "rmarkdown, bookdown, blogdown and flexdashboard extend R reports to books, blogs and dashboards",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

    add(1630, "R Application Deployment", "R Application Deployment یکی از درس‌های دورهٔ R است. R با C/C++، Python، Java و وب تعامل دارد و می‌تواند به API، داشبورد Shiny، گزارش reproducible و برنامهٔ تحت وب تبدیل شود.",
        ["R Application Deployment: Rcpp و interfaceهای .C/.Call/.External کد C/C++ را به R متصل می‌کنند؛ reticulate و rJava پل Python و Java هستند.","در R Application Deployment با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","httr/httr2/curl برای APIها، rvest برای استخراج وب، Shiny و Plumber برای برنامه‌های تعاملی و سرویس‌های HTTP و R Markdown/Quarto برای گزارش استفاده می‌شوند."],
        "# R Application Deployment\n# install.packages(c(\"rmarkdown\", \"bookdown\", \"blogdown\", \"flexdashboard\"))\ncat(\"rmarkdown, bookdown, blogdown and flexdashboard extend R reports to books, blogs and dashboards\\n\")",
        "rmarkdown, bookdown, blogdown and flexdashboard extend R reports to books, blogs and dashboards",
        "کد بومی را فقط برای گلوگاه‌های واقعی بنویس، ورودی مرزی را اعتبارسنجی کن و برنامهٔ تحلیلی را با renv و مستندات قابل بازتولید نگه دار.");

})();
