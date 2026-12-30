(function () {
    const add = rGroup("39. R Machine Learning and Data Science");

    add(1688, "R for Data Science", "R for Data Science یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["R for Data Science: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در R for Data Science با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# R for Data Science\ncat(nrow(iris), ncol(iris), length(unique(iris$Species)), \"\\n\")",
        "150 5 3",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1689, "Data Science Workflow", "Data Science Workflow یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Data Science Workflow: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Data Science Workflow با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Data Science Workflow\ncat(nrow(iris), ncol(iris), length(unique(iris$Species)), \"\\n\")",
        "150 5 3",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1690, "Exploratory Data Analysis", "Exploratory Data Analysis یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Exploratory Data Analysis: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Exploratory Data Analysis با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Exploratory Data Analysis\ncat(nrow(iris), ncol(iris), length(unique(iris$Species)), \"\\n\")",
        "150 5 3",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1691, "Data Preprocessing", "Data Preprocessing یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Data Preprocessing: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Data Preprocessing با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Data Preprocessing\nd <- iris\nd$ratio <- d$Sepal.Length / d$Sepal.Width\nkeep <- c(\"Species\", \"ratio\")\ncat(ncol(d[, keep]), round(mean(d$ratio), 2), \"\\n\")",
        "2 1.95",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1692, "Feature Engineering", "Feature Engineering یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Feature Engineering: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Feature Engineering با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Feature Engineering\nd <- iris\nd$ratio <- d$Sepal.Length / d$Sepal.Width\nkeep <- c(\"Species\", \"ratio\")\ncat(ncol(d[, keep]), round(mean(d$ratio), 2), \"\\n\")",
        "2 1.95",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1693, "Feature Selection", "Feature Selection یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Feature Selection: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Feature Selection با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Feature Selection\nd <- iris\nd$ratio <- d$Sepal.Length / d$Sepal.Width\nkeep <- c(\"Species\", \"ratio\")\ncat(ncol(d[, keep]), round(mean(d$ratio), 2), \"\\n\")",
        "2 1.95",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1694, "Data Splitting", "Data Splitting یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Data Splitting: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Data Splitting با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Data Splitting\nset.seed(1)\nidx <- sample(nrow(iris), 0.7 * nrow(iris))\ntrain <- iris[idx, ]; test <- iris[-idx, ]\ncat(nrow(train), nrow(test), \"\\n\")",
        "105 45",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1695, "Training Data", "Training Data یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Training Data: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Training Data با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Training Data\nset.seed(1)\nidx <- sample(nrow(iris), 0.7 * nrow(iris))\ntrain <- iris[idx, ]; test <- iris[-idx, ]\ncat(nrow(train), nrow(test), \"\\n\")",
        "105 45",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1696, "Testing Data", "Testing Data یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Testing Data: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Testing Data با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Testing Data\nset.seed(1)\nidx <- sample(nrow(iris), 0.7 * nrow(iris))\ntrain <- iris[idx, ]; test <- iris[-idx, ]\ncat(nrow(train), nrow(test), \"\\n\")",
        "105 45",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1697, "Validation Data", "Validation Data یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Validation Data: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Validation Data با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Validation Data\nset.seed(1)\nidx <- sample(nrow(iris), 0.7 * nrow(iris))\ntrain <- iris[idx, ]; test <- iris[-idx, ]\ncat(nrow(train), nrow(test), \"\\n\")",
        "105 45",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1698, "Cross-Validation", "Cross-Validation یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Cross-Validation: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Cross-Validation با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Cross-Validation\nset.seed(1)\nfolds <- sample(rep(1:5, length.out = nrow(iris)))\ncat(length(unique(folds)), tabulate(folds, 5), \"\\n\")",
        "5 30 30 30 30 30",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1699, "Machine Learning Fundamentals", "Machine Learning Fundamentals یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Machine Learning Fundamentals: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Machine Learning Fundamentals با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Machine Learning Fundamentals\ncat(\"supervised uses labels; unsupervised finds structure in features\\n\")",
        "supervised uses labels; unsupervised finds structure in features",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1700, "Supervised Learning", "Supervised Learning یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Supervised Learning: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Supervised Learning با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Supervised Learning\ncat(\"supervised uses labels; unsupervised finds structure in features\\n\")",
        "supervised uses labels; unsupervised finds structure in features",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1701, "Unsupervised Learning", "Unsupervised Learning یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Unsupervised Learning: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Unsupervised Learning با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Unsupervised Learning\ncat(\"supervised uses labels; unsupervised finds structure in features\\n\")",
        "supervised uses labels; unsupervised finds structure in features",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1702, "Classification", "Classification یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Classification: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Classification با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Classification\ncat(is.factor(iris$Species), is.numeric(iris$Sepal.Length), length(unique(iris$Species)), \"\\n\")",
        "TRUE TRUE 3",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1703, "Regression", "Regression یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Regression: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Regression با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Regression\ncat(is.factor(iris$Species), is.numeric(iris$Sepal.Length), length(unique(iris$Species)), \"\\n\")",
        "TRUE TRUE 3",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1704, "Clustering", "Clustering یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Clustering: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Clustering با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Clustering\ncat(is.factor(iris$Species), is.numeric(iris$Sepal.Length), length(unique(iris$Species)), \"\\n\")",
        "TRUE TRUE 3",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1705, "Decision Trees", "Decision Trees یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Decision Trees: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Decision Trees با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Decision Trees\n# install.packages(\"rpart\")\nlibrary(rpart)\nfit <- rpart(Species ~ ., data = iris)\npred <- predict(fit, iris, type = \"class\")\ncat(mean(pred == iris$Species) > 0.8, \"\\n\")",
        "TRUE",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1706, "Random Forests", "Random Forests یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Random Forests: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Random Forests با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Random Forests\n# install.packages(\"randomForest\")\nlibrary(randomForest)\nset.seed(1)\nfit <- randomForest(Species ~ ., data = iris)\npred <- predict(fit, iris)\ncat(mean(pred == iris$Species) > 0.9, \"\\n\")",
        "TRUE",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1707, "Support Vector Machines", "Support Vector Machines یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Support Vector Machines: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Support Vector Machines با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Support Vector Machines\n# install.packages(\"e1071\")\nlibrary(e1071)\nfit <- svm(Species ~ ., data = iris)\npred <- predict(fit, iris)\ncat(mean(pred == iris$Species) > 0.9, \"\\n\")",
        "TRUE",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1708, "K-Nearest Neighbors", "K-Nearest Neighbors یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["K-Nearest Neighbors: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در K-Nearest Neighbors با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# K-Nearest Neighbors\nlibrary(class)\nset.seed(1)\nidx <- sample(nrow(iris), 105)\npred <- knn(iris[idx, 1:4], iris[-idx, 1:4], iris$Species[idx], k = 3)\ncat(length(pred), \"\\n\")",
        "45",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1709, "Naive Bayes", "Naive Bayes یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Naive Bayes: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Naive Bayes با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Naive Bayes\nlibrary(e1071)\nfit <- naiveBayes(Species ~ ., data = iris)\npred <- predict(fit, iris)\ncat(mean(pred == iris$Species) > 0.9, \"\\n\")",
        "TRUE",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1710, "Gradient Boosting", "Gradient Boosting یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Gradient Boosting: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Gradient Boosting با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Gradient Boosting\n# install.packages(c(\"xgboost\", \"nnet\", \"keras\"))\ncat(\"boosted trees, neural networks and deep learning train on feature matrices and labels\\n\")",
        "boosted trees, neural networks and deep learning train on feature matrices and labels",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1711, "XGBoost", "XGBoost یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["XGBoost: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در XGBoost با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# XGBoost\n# install.packages(c(\"xgboost\", \"nnet\", \"keras\"))\ncat(\"boosted trees, neural networks and deep learning train on feature matrices and labels\\n\")",
        "boosted trees, neural networks and deep learning train on feature matrices and labels",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1712, "Neural Networks", "Neural Networks یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Neural Networks: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Neural Networks با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Neural Networks\n# install.packages(c(\"xgboost\", \"nnet\", \"keras\"))\ncat(\"boosted trees, neural networks and deep learning train on feature matrices and labels\\n\")",
        "boosted trees, neural networks and deep learning train on feature matrices and labels",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1713, "Deep Learning", "Deep Learning یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Deep Learning: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Deep Learning با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Deep Learning\n# install.packages(c(\"xgboost\", \"nnet\", \"keras\"))\ncat(\"boosted trees, neural networks and deep learning train on feature matrices and labels\\n\")",
        "boosted trees, neural networks and deep learning train on feature matrices and labels",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1714, "caret Package", "caret Package یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["caret Package: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در caret Package با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# caret Package\n# install.packages(\"caret\")\nlibrary(caret)\nfit <- train(Species ~ ., data = iris, method = \"rpart\", trControl = trainControl(method = \"none\"))\ncat(inherits(fit, \"train\"), \"\\n\")",
        "TRUE",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1715, "tidymodels", "tidymodels یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["tidymodels: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در tidymodels با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# tidymodels\n# install.packages(\"tidymodels\")\nlibrary(parsnip)\nspec <- decision_tree() |> set_engine(\"rpart\") |> set_mode(\"classification\")\ncat(inherits(spec, \"model_spec\"), \"\\n\")",
        "TRUE",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1716, "parsnip", "parsnip یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["parsnip: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در parsnip با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# parsnip\n# install.packages(\"tidymodels\")\nlibrary(parsnip)\nspec <- decision_tree() |> set_engine(\"rpart\") |> set_mode(\"classification\")\ncat(inherits(spec, \"model_spec\"), \"\\n\")",
        "TRUE",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1717, "recipes", "recipes یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["recipes: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در recipes با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# recipes\n# install.packages(\"tidymodels\")\nlibrary(parsnip)\nspec <- decision_tree() |> set_engine(\"rpart\") |> set_mode(\"classification\")\ncat(inherits(spec, \"model_spec\"), \"\\n\")",
        "TRUE",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1718, "workflows", "workflows یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["workflows: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در workflows با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# workflows\n# install.packages(\"tidymodels\")\nlibrary(parsnip)\nspec <- decision_tree() |> set_engine(\"rpart\") |> set_mode(\"classification\")\ncat(inherits(spec, \"model_spec\"), \"\\n\")",
        "TRUE",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1719, "tune", "tune یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["tune: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در tune با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# tune\n# install.packages(\"tidymodels\")\nlibrary(parsnip)\nspec <- decision_tree() |> set_engine(\"rpart\") |> set_mode(\"classification\")\ncat(inherits(spec, \"model_spec\"), \"\\n\")",
        "TRUE",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1720, "yardstick", "yardstick یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["yardstick: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در yardstick با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# yardstick\n# install.packages(\"yardstick\")\nlibrary(yardstick)\nd <- data.frame(truth = factor(c(\"a\", \"b\")), pred = factor(c(\"a\", \"a\")))\ncat(round(accuracy(d, truth, pred)$.estimate, 2), \"\\n\")",
        "0.5",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1721, "rsample", "rsample یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["rsample: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در rsample با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# rsample\n# install.packages(\"rsample\")\nlibrary(rsample)\nsp <- initial_split(iris, prop = 0.7)\ncat(nrow(training(sp)), nrow(testing(sp)), \"\\n\")",
        "105 45",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1722, "Model Evaluation", "Model Evaluation یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Model Evaluation: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Model Evaluation با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Model Evaluation\nactual <- c(1, 0, 1, 1, 0, 1)\npred <- c(1, 0, 1, 0, 0, 1)\ntp <- sum(actual == 1 & pred == 1); fp <- sum(actual == 0 & pred == 1); fn <- sum(actual == 1 & pred == 0); tn <- sum(actual == 0 & pred == 0)\nacc <- (tp + tn) / length(actual); prec <- tp / (tp + fp); rec <- tp / (tp + fn); f1 <- 2 * prec * rec / (prec + rec)\ncat(round(c(acc, prec, rec, f1), 2), \"\\n\")",
        "0.83 1 0.75 0.86",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1723, "Accuracy", "Accuracy یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Accuracy: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Accuracy با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Accuracy\nactual <- c(1, 0, 1, 1, 0, 1)\npred <- c(1, 0, 1, 0, 0, 1)\ntp <- sum(actual == 1 & pred == 1); fp <- sum(actual == 0 & pred == 1); fn <- sum(actual == 1 & pred == 0); tn <- sum(actual == 0 & pred == 0)\nacc <- (tp + tn) / length(actual); prec <- tp / (tp + fp); rec <- tp / (tp + fn); f1 <- 2 * prec * rec / (prec + rec)\ncat(round(c(acc, prec, rec, f1), 2), \"\\n\")",
        "0.83 1 0.75 0.86",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1724, "Precision", "Precision یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Precision: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Precision با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Precision\nactual <- c(1, 0, 1, 1, 0, 1)\npred <- c(1, 0, 1, 0, 0, 1)\ntp <- sum(actual == 1 & pred == 1); fp <- sum(actual == 0 & pred == 1); fn <- sum(actual == 1 & pred == 0); tn <- sum(actual == 0 & pred == 0)\nacc <- (tp + tn) / length(actual); prec <- tp / (tp + fp); rec <- tp / (tp + fn); f1 <- 2 * prec * rec / (prec + rec)\ncat(round(c(acc, prec, rec, f1), 2), \"\\n\")",
        "0.83 1 0.75 0.86",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1725, "Recall", "Recall یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Recall: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Recall با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Recall\nactual <- c(1, 0, 1, 1, 0, 1)\npred <- c(1, 0, 1, 0, 0, 1)\ntp <- sum(actual == 1 & pred == 1); fp <- sum(actual == 0 & pred == 1); fn <- sum(actual == 1 & pred == 0); tn <- sum(actual == 0 & pred == 0)\nacc <- (tp + tn) / length(actual); prec <- tp / (tp + fp); rec <- tp / (tp + fn); f1 <- 2 * prec * rec / (prec + rec)\ncat(round(c(acc, prec, rec, f1), 2), \"\\n\")",
        "0.83 1 0.75 0.86",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1726, "F1 Score", "F1 Score یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["F1 Score: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در F1 Score با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# F1 Score\nactual <- c(1, 0, 1, 1, 0, 1)\npred <- c(1, 0, 1, 0, 0, 1)\ntp <- sum(actual == 1 & pred == 1); fp <- sum(actual == 0 & pred == 1); fn <- sum(actual == 1 & pred == 0); tn <- sum(actual == 0 & pred == 0)\nacc <- (tp + tn) / length(actual); prec <- tp / (tp + fp); rec <- tp / (tp + fn); f1 <- 2 * prec * rec / (prec + rec)\ncat(round(c(acc, prec, rec, f1), 2), \"\\n\")",
        "0.83 1 0.75 0.86",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1727, "ROC Curves", "ROC Curves یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["ROC Curves: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در ROC Curves با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# ROC Curves\npos <- c(0.9, 0.8, 0.7); neg <- c(0.4, 0.3, 0.2)\nauc <- mean(outer(pos, neg, \">\"))\nactual <- factor(c(1, 0, 1, 0)); pred <- factor(c(1, 0, 1, 1))\nm <- table(actual, pred)\ncat(auc, sum(diag(m)), \"\\n\")",
        "1 3",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1728, "AUC", "AUC یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["AUC: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در AUC با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# AUC\npos <- c(0.9, 0.8, 0.7); neg <- c(0.4, 0.3, 0.2)\nauc <- mean(outer(pos, neg, \">\"))\nactual <- factor(c(1, 0, 1, 0)); pred <- factor(c(1, 0, 1, 1))\nm <- table(actual, pred)\ncat(auc, sum(diag(m)), \"\\n\")",
        "1 3",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1729, "Confusion Matrix", "Confusion Matrix یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Confusion Matrix: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Confusion Matrix با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Confusion Matrix\npos <- c(0.9, 0.8, 0.7); neg <- c(0.4, 0.3, 0.2)\nauc <- mean(outer(pos, neg, \">\"))\nactual <- factor(c(1, 0, 1, 0)); pred <- factor(c(1, 0, 1, 1))\nm <- table(actual, pred)\ncat(auc, sum(diag(m)), \"\\n\")",
        "1 3",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1730, "Hyperparameter Tuning", "Hyperparameter Tuning یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Hyperparameter Tuning: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Hyperparameter Tuning با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Hyperparameter Tuning\ngrid <- expand.grid(k = 1:5, depth = 1:3)\ncat(nrow(grid), min(grid$k), max(grid$depth), \"\\n\")",
        "15 1 3",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1731, "Model Interpretation", "Model Interpretation یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Model Interpretation: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Model Interpretation با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Model Interpretation\nlibrary(rpart)\nfit <- rpart(Species ~ ., data = iris)\ncat(length(fit$variable.importance) > 0, \"\\n\")",
        "TRUE",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1732, "Feature Importance", "Feature Importance یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Feature Importance: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Feature Importance با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Feature Importance\nlibrary(rpart)\nfit <- rpart(Species ~ ., data = iris)\ncat(length(fit$variable.importance) > 0, \"\\n\")",
        "TRUE",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1733, "Model Deployment", "Model Deployment یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Model Deployment: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Model Deployment با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Model Deployment\nf <- tempfile(fileext = \".rds\")\nsaveRDS(list(model = \"demo\", version = 1), f)\ncat(file.exists(f), \"\\n\")\nunlink(f)",
        "TRUE",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

    add(1734, "Machine Learning Best Practices", "Machine Learning Best Practices یکی از درس‌های دورهٔ R است. R جریان کار علم داده از آماده‌سازی و تقسیم داده تا آموزش، ارزیابی، تنظیم ابرپارامتر و استقرار مدل را با بسته‌های پایه و tidymodels پوشش می‌دهد.",
        ["Machine Learning Best Practices: در یادگیری نظارت‌شده مدل از دادهٔ برچسب‌دار الگو می‌آموزد و در یادگیری بدون نظارت ساختار مانند خوشه‌بندی را کشف می‌کند.","در Machine Learning Best Practices با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tidymodels با rsample/recipes/parsnip/workflows/tune/yardstick جریان کار را یکدست می‌کند و caret گزینهٔ قدیمی‌تر و پرکاربرد است."],
        "# Machine Learning Best Practices\ncat(\"prevent leakage, lock the test set, tune with CV and monitor deployed models\\n\")",
        "prevent leakage, lock the test set, tune with CV and monitor deployed models",
        "دادهٔ آزمون را تا پایان قفل کن، با اعتبارسنجی متقابل تنظیم کن و معیارها را متناسب با هزینهٔ خطای دامنه انتخاب کن.");

})();
