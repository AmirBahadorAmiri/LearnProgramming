(function () {
    const add = rGroup("38. R Testing, Package Development and Projects");

    add(1631, "R Testing", "R Testing یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["R Testing: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در R Testing با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# R Testing\nadd <- function(a, b) a + b\nstopifnot(add(2, 3) == 5)\ncat(\"unit check passed\\n\")",
        "unit check passed",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1632, "Unit Testing", "Unit Testing یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Unit Testing: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Unit Testing با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Unit Testing\nadd <- function(a, b) a + b\nstopifnot(add(2, 3) == 5)\ncat(\"unit check passed\\n\")",
        "unit check passed",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1633, "Integration Testing", "Integration Testing یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Integration Testing: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Integration Testing با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Integration Testing\nadd <- function(a, b) a + b\nstopifnot(add(2, 3) == 5)\ncat(\"unit check passed\\n\")",
        "unit check passed",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1634, "Regression Testing", "Regression Testing یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Regression Testing: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Regression Testing با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Regression Testing\nadd <- function(a, b) a + b\nstopifnot(add(2, 3) == 5)\ncat(\"unit check passed\\n\")",
        "unit check passed",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1635, "Testthat", "Testthat یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Testthat: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Testthat با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Testthat\n# install.packages(\"testthat\")\nlibrary(testthat)\ntest_that(\"arithmetic works\", {\n  expect_equal(1 + 1, 2)\n  expect_identical(1L, 1L)\n  expect_true(2 > 1)\n  expect_false(1 > 2)\n})\ncat(\"tests passed\\n\")",
        "tests passed",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1636, "test_that()", "test_that() یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["test_that(): testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در test_that() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# test_that()\n# install.packages(\"testthat\")\nlibrary(testthat)\ntest_that(\"arithmetic works\", {\n  expect_equal(1 + 1, 2)\n  expect_identical(1L, 1L)\n  expect_true(2 > 1)\n  expect_false(1 > 2)\n})\ncat(\"tests passed\\n\")",
        "tests passed",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1637, "expect_equal()", "expect_equal() یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["expect_equal(): testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در expect_equal() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# expect_equal()\n# install.packages(\"testthat\")\nlibrary(testthat)\ntest_that(\"arithmetic works\", {\n  expect_equal(1 + 1, 2)\n  expect_identical(1L, 1L)\n  expect_true(2 > 1)\n  expect_false(1 > 2)\n})\ncat(\"tests passed\\n\")",
        "tests passed",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1638, "expect_identical()", "expect_identical() یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["expect_identical(): testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در expect_identical() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# expect_identical()\n# install.packages(\"testthat\")\nlibrary(testthat)\ntest_that(\"arithmetic works\", {\n  expect_equal(1 + 1, 2)\n  expect_identical(1L, 1L)\n  expect_true(2 > 1)\n  expect_false(1 > 2)\n})\ncat(\"tests passed\\n\")",
        "tests passed",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1639, "expect_true()", "expect_true() یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["expect_true(): testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در expect_true() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# expect_true()\n# install.packages(\"testthat\")\nlibrary(testthat)\ntest_that(\"arithmetic works\", {\n  expect_equal(1 + 1, 2)\n  expect_identical(1L, 1L)\n  expect_true(2 > 1)\n  expect_false(1 > 2)\n})\ncat(\"tests passed\\n\")",
        "tests passed",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1640, "expect_false()", "expect_false() یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["expect_false(): testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در expect_false() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# expect_false()\n# install.packages(\"testthat\")\nlibrary(testthat)\ntest_that(\"arithmetic works\", {\n  expect_equal(1 + 1, 2)\n  expect_identical(1L, 1L)\n  expect_true(2 > 1)\n  expect_false(1 > 2)\n})\ncat(\"tests passed\\n\")",
        "tests passed",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1641, "expect_error()", "expect_error() یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["expect_error(): testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در expect_error() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# expect_error()\nlibrary(testthat)\ntest_that(\"conditions are caught\", {\n  expect_error(stop(\"x\"))\n  expect_warning(warning(\"w\"))\n})\ncat(\"condition tests passed\\n\")",
        "condition tests passed",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1642, "expect_warning()", "expect_warning() یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["expect_warning(): testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در expect_warning() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# expect_warning()\nlibrary(testthat)\ntest_that(\"conditions are caught\", {\n  expect_error(stop(\"x\"))\n  expect_warning(warning(\"w\"))\n})\ncat(\"condition tests passed\\n\")",
        "condition tests passed",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1643, "Test Fixtures", "Test Fixtures یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Test Fixtures: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Test Fixtures با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Test Fixtures\ncat(\"use fixture files, local_mocked_bindings and expect_snapshot in testthat\\n\")",
        "use fixture files, local_mocked_bindings and expect_snapshot in testthat",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1644, "Mocking", "Mocking یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Mocking: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Mocking با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Mocking\ncat(\"use fixture files, local_mocked_bindings and expect_snapshot in testthat\\n\")",
        "use fixture files, local_mocked_bindings and expect_snapshot in testthat",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1645, "Snapshot Testing", "Snapshot Testing یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Snapshot Testing: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Snapshot Testing با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Snapshot Testing\ncat(\"use fixture files, local_mocked_bindings and expect_snapshot in testthat\\n\")",
        "use fixture files, local_mocked_bindings and expect_snapshot in testthat",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1646, "Code Coverage", "Code Coverage یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Code Coverage: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Code Coverage با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Code Coverage\n# install.packages(\"covr\")\ncat(\"covr::package_coverage() measures tested code paths\\n\")",
        "covr::package_coverage() measures tested code paths",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1647, "covr Package", "covr Package یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["covr Package: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در covr Package با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# covr Package\n# install.packages(\"covr\")\ncat(\"covr::package_coverage() measures tested code paths\\n\")",
        "covr::package_coverage() measures tested code paths",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1648, "Continuous Integration", "Continuous Integration یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Continuous Integration: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Continuous Integration با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Continuous Integration\ncat(\"run R CMD check and testthat in GitHub Actions on every push\\n\")",
        "run R CMD check and testthat in GitHub Actions on every push",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1649, "Git and R Projects", "Git and R Projects یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Git and R Projects: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Git and R Projects با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Git and R Projects\ncat(\"commit code, tests and renv.lock; tag releases in Git\\n\")",
        "commit code, tests and renv.lock; tag releases in Git",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1650, "GitHub for R", "GitHub for R یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["GitHub for R: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در GitHub for R با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# GitHub for R\ncat(\"commit code, tests and renv.lock; tag releases in Git\\n\")",
        "commit code, tests and renv.lock; tag releases in Git",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1651, "GitHub Actions", "GitHub Actions یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["GitHub Actions: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در GitHub Actions با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# GitHub Actions\ncat(\"run R CMD check and testthat in GitHub Actions on every push\\n\")",
        "run R CMD check and testthat in GitHub Actions on every push",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1652, "R Package Development", "R Package Development یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["R Package Development: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در R Package Development با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# R Package Development\n# install.packages(c(\"devtools\", \"usethis\", \"roxygen2\", \"testthat\", \"pkgdown\"))\ncat(\"devtools::create_package() starts a tested, documented R package\\n\")",
        "devtools::create_package() starts a tested, documented R package",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1653, "devtools", "devtools یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["devtools: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در devtools با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# devtools\n# install.packages(c(\"devtools\", \"usethis\", \"roxygen2\", \"testthat\", \"pkgdown\"))\ncat(\"devtools::create_package() starts a tested, documented R package\\n\")",
        "devtools::create_package() starts a tested, documented R package",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1654, "usethis", "usethis یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["usethis: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در usethis با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# usethis\n# install.packages(c(\"devtools\", \"usethis\", \"roxygen2\", \"testthat\", \"pkgdown\"))\ncat(\"devtools::create_package() starts a tested, documented R package\\n\")",
        "devtools::create_package() starts a tested, documented R package",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1655, "roxygen2", "roxygen2 یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["roxygen2: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در roxygen2 با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# roxygen2\n# install.packages(c(\"devtools\", \"usethis\", \"roxygen2\", \"testthat\", \"pkgdown\"))\ncat(\"devtools::create_package() starts a tested, documented R package\\n\")",
        "devtools::create_package() starts a tested, documented R package",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1656, "testthat", "testthat یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["testthat: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در testthat با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# testthat\n# install.packages(\"testthat\")\nlibrary(testthat)\ntest_that(\"arithmetic works\", {\n  expect_equal(1 + 1, 2)\n  expect_identical(1L, 1L)\n  expect_true(2 > 1)\n  expect_false(1 > 2)\n})\ncat(\"tests passed\\n\")",
        "tests passed",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1657, "pkgdown", "pkgdown یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["pkgdown: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در pkgdown با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# pkgdown\n# install.packages(c(\"devtools\", \"usethis\", \"roxygen2\", \"testthat\", \"pkgdown\"))\ncat(\"devtools::create_package() starts a tested, documented R package\\n\")",
        "devtools::create_package() starts a tested, documented R package",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1658, "DESCRIPTION", "DESCRIPTION یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["DESCRIPTION: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در DESCRIPTION با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# DESCRIPTION\np <- file.path(tempdir(), \"pkg-demo\")\ndir.create(p, showWarnings = FALSE)\nwriteLines(c(\"Package: pkgdemo\", \"Version: 0.1.0\", \"Title: Demo\"), file.path(p, \"DESCRIPTION\"))\nwriteLines(\"export(hello)\", file.path(p, \"NAMESPACE\"))\ncat(file.exists(file.path(p, \"DESCRIPTION\")), file.exists(file.path(p, \"NAMESPACE\")), \"\\n\")\nunlink(p, recursive = TRUE)",
        "TRUE TRUE",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1659, "NAMESPACE", "NAMESPACE یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["NAMESPACE: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در NAMESPACE با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# NAMESPACE\np <- file.path(tempdir(), \"pkg-demo\")\ndir.create(p, showWarnings = FALSE)\nwriteLines(c(\"Package: pkgdemo\", \"Version: 0.1.0\", \"Title: Demo\"), file.path(p, \"DESCRIPTION\"))\nwriteLines(\"export(hello)\", file.path(p, \"NAMESPACE\"))\ncat(file.exists(file.path(p, \"DESCRIPTION\")), file.exists(file.path(p, \"NAMESPACE\")), \"\\n\")\nunlink(p, recursive = TRUE)",
        "TRUE TRUE",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1660, "NEWS.md", "NEWS.md یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["NEWS.md: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در NEWS.md با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# NEWS.md\np <- file.path(tempdir(), \"pkg-demo\")\ndir.create(p, showWarnings = FALSE)\nwriteLines(c(\"Package: pkgdemo\", \"Version: 0.1.0\", \"Title: Demo\"), file.path(p, \"DESCRIPTION\"))\nwriteLines(\"export(hello)\", file.path(p, \"NAMESPACE\"))\ncat(file.exists(file.path(p, \"DESCRIPTION\")), file.exists(file.path(p, \"NAMESPACE\")), \"\\n\")\nunlink(p, recursive = TRUE)",
        "TRUE TRUE",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1661, "README", "README یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["README: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در README با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# README\np <- file.path(tempdir(), \"pkg-demo\")\ndir.create(p, showWarnings = FALSE)\nwriteLines(c(\"Package: pkgdemo\", \"Version: 0.1.0\", \"Title: Demo\"), file.path(p, \"DESCRIPTION\"))\nwriteLines(\"export(hello)\", file.path(p, \"NAMESPACE\"))\ncat(file.exists(file.path(p, \"DESCRIPTION\")), file.exists(file.path(p, \"NAMESPACE\")), \"\\n\")\nunlink(p, recursive = TRUE)",
        "TRUE TRUE",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1662, "Roxygen Documentation", "Roxygen Documentation یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Roxygen Documentation: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Roxygen Documentation با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Roxygen Documentation\ncat(\"roxygen2 comments generate man pages; knitr vignettes demonstrate workflows\\n\")",
        "roxygen2 comments generate man pages; knitr vignettes demonstrate workflows",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1663, "Package Vignettes", "Package Vignettes یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Package Vignettes: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Package Vignettes با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Package Vignettes\ncat(\"roxygen2 comments generate man pages; knitr vignettes demonstrate workflows\\n\")",
        "roxygen2 comments generate man pages; knitr vignettes demonstrate workflows",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1664, "Package Dependencies", "Package Dependencies یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Package Dependencies: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Package Dependencies با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Package Dependencies\ncat(\"roxygen2 comments generate man pages; knitr vignettes demonstrate workflows\\n\")",
        "roxygen2 comments generate man pages; knitr vignettes demonstrate workflows",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1665, "Package Testing", "Package Testing یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Package Testing: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Package Testing با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Package Testing\ncat(\"R CMD build pkg; R CMD check --no-manual pkg_0.1.0.tar.gz\\n\")",
        "R CMD build pkg; R CMD check --no-manual pkg_0.1.0.tar.gz",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1666, "Package Checking", "Package Checking یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Package Checking: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Package Checking با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Package Checking\ncat(\"R CMD build pkg; R CMD check --no-manual pkg_0.1.0.tar.gz\\n\")",
        "R CMD build pkg; R CMD check --no-manual pkg_0.1.0.tar.gz",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1667, "R CMD check", "R CMD check یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["R CMD check: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در R CMD check با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# R CMD check\ncat(\"R CMD build pkg; R CMD check --no-manual pkg_0.1.0.tar.gz\\n\")",
        "R CMD build pkg; R CMD check --no-manual pkg_0.1.0.tar.gz",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1668, "R CMD build", "R CMD build یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["R CMD build: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در R CMD build با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# R CMD build\ncat(\"R CMD build pkg; R CMD check --no-manual pkg_0.1.0.tar.gz\\n\")",
        "R CMD build pkg; R CMD check --no-manual pkg_0.1.0.tar.gz",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1669, "Package Installation", "Package Installation یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Package Installation: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Package Installation با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Package Installation\ncat(\"use semantic versions, NEWS entries, reverse dependency checks and CRAN submission comments\\n\")",
        "use semantic versions, NEWS entries, reverse dependency checks and CRAN submission comments",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1670, "Package Distribution", "Package Distribution یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Package Distribution: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Package Distribution با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Package Distribution\ncat(\"use semantic versions, NEWS entries, reverse dependency checks and CRAN submission comments\\n\")",
        "use semantic versions, NEWS entries, reverse dependency checks and CRAN submission comments",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1671, "CRAN Submission", "CRAN Submission یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["CRAN Submission: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در CRAN Submission با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# CRAN Submission\ncat(\"use semantic versions, NEWS entries, reverse dependency checks and CRAN submission comments\\n\")",
        "use semantic versions, NEWS entries, reverse dependency checks and CRAN submission comments",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1672, "Package Versioning", "Package Versioning یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Package Versioning: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Package Versioning با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Package Versioning\ncat(\"use semantic versions, NEWS entries, reverse dependency checks and CRAN submission comments\\n\")",
        "use semantic versions, NEWS entries, reverse dependency checks and CRAN submission comments",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1673, "Semantic Versioning", "Semantic Versioning یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Semantic Versioning: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Semantic Versioning با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Semantic Versioning\ncat(\"use semantic versions, NEWS entries, reverse dependency checks and CRAN submission comments\\n\")",
        "use semantic versions, NEWS entries, reverse dependency checks and CRAN submission comments",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1674, "Package Maintenance", "Package Maintenance یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Package Maintenance: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Package Maintenance با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Package Maintenance\ncat(\"use semantic versions, NEWS entries, reverse dependency checks and CRAN submission comments\\n\")",
        "use semantic versions, NEWS entries, reverse dependency checks and CRAN submission comments",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1675, "Reproducible Research", "Reproducible Research یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Reproducible Research: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Reproducible Research با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Reproducible Research\n# install.packages(\"renv\")\ncat(\"renv::init() records package versions in renv.lock for reproducible restores\\n\")",
        "renv::init() records package versions in renv.lock for reproducible restores",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1676, "Reproducible Environments", "Reproducible Environments یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Reproducible Environments: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Reproducible Environments با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Reproducible Environments\n# install.packages(\"renv\")\ncat(\"renv::init() records package versions in renv.lock for reproducible restores\\n\")",
        "renv::init() records package versions in renv.lock for reproducible restores",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1677, "renv", "renv یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["renv: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در renv با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# renv\n# install.packages(\"renv\")\ncat(\"renv::init() records package versions in renv.lock for reproducible restores\\n\")",
        "renv::init() records package versions in renv.lock for reproducible restores",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1678, "Packrat", "Packrat یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Packrat: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Packrat با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Packrat\n# install.packages(\"renv\")\ncat(\"renv::init() records package versions in renv.lock for reproducible restores\\n\")",
        "renv::init() records package versions in renv.lock for reproducible restores",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1679, "Project Organization", "Project Organization یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Project Organization: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Project Organization با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Project Organization\np <- file.path(tempdir(), \"project\")\ndir.create(file.path(p, c(\"R\", \"data\", \"output\")), recursive = TRUE, showWarnings = FALSE)\ncat(dir.exists(file.path(p, \"R\")), dir.exists(file.path(p, \"data\")), \"\\n\")\nunlink(p, recursive = TRUE)",
        "TRUE TRUE",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1680, "R Project Structure", "R Project Structure یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["R Project Structure: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در R Project Structure با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# R Project Structure\np <- file.path(tempdir(), \"project\")\ndir.create(file.path(p, c(\"R\", \"data\", \"output\")), recursive = TRUE, showWarnings = FALSE)\ncat(dir.exists(file.path(p, \"R\")), dir.exists(file.path(p, \"data\")), \"\\n\")\nunlink(p, recursive = TRUE)",
        "TRUE TRUE",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1681, "R Coding Style", "R Coding Style یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["R Coding Style: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در R Coding Style با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# R Coding Style\n# install.packages(c(\"lintr\", \"styler\"))\ncat(\"use lintr::lint() and styler::style_dir() before code review\\n\")",
        "use lintr::lint() and styler::style_dir() before code review",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1682, "lintr", "lintr یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["lintr: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در lintr با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# lintr\n# install.packages(c(\"lintr\", \"styler\"))\ncat(\"use lintr::lint() and styler::style_dir() before code review\\n\")",
        "use lintr::lint() and styler::style_dir() before code review",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1683, "styler", "styler یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["styler: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در styler با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# styler\n# install.packages(c(\"lintr\", \"styler\"))\ncat(\"use lintr::lint() and styler::style_dir() before code review\\n\")",
        "use lintr::lint() and styler::style_dir() before code review",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1684, "Code Review", "Code Review یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Code Review: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Code Review با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Code Review\n# install.packages(c(\"lintr\", \"styler\"))\ncat(\"use lintr::lint() and styler::style_dir() before code review\\n\")",
        "use lintr::lint() and styler::style_dir() before code review",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1685, "R Security", "R Security یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["R Security: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در R Security با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# R Security\nf <- tempfile(); writeLines(\"x\", f)\ncat(nchar(tools::md5sum(f)) == 32, \"\\n\")\nunlink(f)",
        "TRUE",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1686, "Dependency Security", "Dependency Security یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["Dependency Security: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در Dependency Security با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# Dependency Security\nf <- tempfile(); writeLines(\"x\", f)\ncat(nchar(tools::md5sum(f)) == 32, \"\\n\")\nunlink(f)",
        "TRUE",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

    add(1687, "R Best Practices", "R Best Practices یکی از درس‌های دورهٔ R است. کیفیت کد R با تست خودکار، بررسی بسته، کنترل نسخه، سبک یکدست و محیط قابل بازتولید تأمین می‌شود.",
        ["R Best Practices: testthat تست‌های واحد و انتظارها را اجرا می‌کند، covr پوشش کد را می‌سنجد و CI/CD تست‌ها را در هر تغییر اجرا می‌کند.","در R Best Practices با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","devtools/usethis ساخت بسته را ساده می‌کنند، roxygen2 مستندات را از کد تولید می‌کند و renv/Packrat نسخهٔ وابستگی‌ها را ثابت نگه می‌دارند."],
        "# R Best Practices\nf <- tempfile(); writeLines(\"x\", f)\ncat(nchar(tools::md5sum(f)) == 32, \"\\n\")\nunlink(f)",
        "TRUE",
        "هر باگ را با یک تست regression ثبت کن و پیش از انتشار R CMD check را بدون error و warning اجرا کن.");

})();
