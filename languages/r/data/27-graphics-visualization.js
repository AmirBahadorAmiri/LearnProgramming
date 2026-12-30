(function () {
    const add = rGroup("27. R Graphics and Visualization");

    add(1079, "R Graphics", "R Graphics یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["R Graphics: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در R Graphics با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# R Graphics\ncat(is.logical(capabilities(\"png\")), is.logical(capabilities(\"cairo\")), \"\\n\")",
        "TRUE TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1080, "Base Graphics", "Base Graphics یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Base Graphics: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Base Graphics با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Base Graphics\ncat(is.logical(capabilities(\"png\")), is.logical(capabilities(\"cairo\")), \"\\n\")",
        "TRUE TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1081, "Graphics Devices", "Graphics Devices یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Graphics Devices: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Graphics Devices با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Graphics Devices\ncat(is.logical(capabilities(\"png\")), is.logical(capabilities(\"cairo\")), \"\\n\")",
        "TRUE TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1082, "plot()", "plot() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["plot(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در plot() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# plot()\nx <- 1:5; y <- x^2\ncat(is.null(plot(x, y)), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1083, "High-Level Plotting", "High-Level Plotting یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["High-Level Plotting: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در High-Level Plotting با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# High-Level Plotting\nx <- 1:5; y <- x^2\ncat(is.null(plot(x, y)), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1084, "Low-Level Plotting", "Low-Level Plotting یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Low-Level Plotting: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Low-Level Plotting با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Low-Level Plotting\nx <- 1:3; y <- 1:3\nplot(x, y)\nlines(x, y)\npoints(2, 2)\ncat(\"layers added\\n\")",
        "layers added",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1085, "Plot Types", "Plot Types یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Plot Types: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Plot Types با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Plot Types\nx <- 1:20\ny <- x + (x %% 3)\nplot(x, y, type = \"b\")\nboxplot(y)\nhist(y)\nplot(density(y))\nqqnorm(y)\ncat(\"multiple base plot types drawn\\n\")",
        "multiple base plot types drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1086, "Scatter Plots", "Scatter Plots یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Scatter Plots: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Scatter Plots با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Scatter Plots\nx <- 1:20\ny <- x + (x %% 3)\nplot(x, y, type = \"b\")\nboxplot(y)\nhist(y)\nplot(density(y))\nqqnorm(y)\ncat(\"multiple base plot types drawn\\n\")",
        "multiple base plot types drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1087, "Line Plots", "Line Plots یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Line Plots: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Line Plots با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Line Plots\nx <- 1:20\ny <- x + (x %% 3)\nplot(x, y, type = \"b\")\nboxplot(y)\nhist(y)\nplot(density(y))\nqqnorm(y)\ncat(\"multiple base plot types drawn\\n\")",
        "multiple base plot types drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1088, "Bar Charts", "Bar Charts یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Bar Charts: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Bar Charts با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Bar Charts\nx <- 1:20\ny <- x + (x %% 3)\nplot(x, y, type = \"b\")\nboxplot(y)\nhist(y)\nplot(density(y))\nqqnorm(y)\ncat(\"multiple base plot types drawn\\n\")",
        "multiple base plot types drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1089, "Pie Charts", "Pie Charts یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Pie Charts: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Pie Charts با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Pie Charts\nx <- 1:20\ny <- x + (x %% 3)\nplot(x, y, type = \"b\")\nboxplot(y)\nhist(y)\nplot(density(y))\nqqnorm(y)\ncat(\"multiple base plot types drawn\\n\")",
        "multiple base plot types drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1090, "Histograms", "Histograms یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Histograms: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Histograms با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Histograms\nx <- 1:20\ny <- x + (x %% 3)\nplot(x, y, type = \"b\")\nboxplot(y)\nhist(y)\nplot(density(y))\nqqnorm(y)\ncat(\"multiple base plot types drawn\\n\")",
        "multiple base plot types drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1091, "Box Plots", "Box Plots یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Box Plots: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Box Plots با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Box Plots\nx <- 1:20\ny <- x + (x %% 3)\nplot(x, y, type = \"b\")\nboxplot(y)\nhist(y)\nplot(density(y))\nqqnorm(y)\ncat(\"multiple base plot types drawn\\n\")",
        "multiple base plot types drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1092, "Strip Charts", "Strip Charts یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Strip Charts: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Strip Charts با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Strip Charts\nx <- 1:20\ny <- x + (x %% 3)\nplot(x, y, type = \"b\")\nboxplot(y)\nhist(y)\nplot(density(y))\nqqnorm(y)\ncat(\"multiple base plot types drawn\\n\")",
        "multiple base plot types drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1093, "Density Plots", "Density Plots یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Density Plots: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Density Plots با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Density Plots\nx <- 1:20\ny <- x + (x %% 3)\nplot(x, y, type = \"b\")\nboxplot(y)\nhist(y)\nplot(density(y))\nqqnorm(y)\ncat(\"multiple base plot types drawn\\n\")",
        "multiple base plot types drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1094, "Dot Charts", "Dot Charts یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Dot Charts: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Dot Charts با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Dot Charts\nx <- 1:20\ny <- x + (x %% 3)\nplot(x, y, type = \"b\")\nboxplot(y)\nhist(y)\nplot(density(y))\nqqnorm(y)\ncat(\"multiple base plot types drawn\\n\")",
        "multiple base plot types drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1095, "Pair Plots", "Pair Plots یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Pair Plots: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Pair Plots با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Pair Plots\nx <- 1:20\ny <- x + (x %% 3)\nplot(x, y, type = \"b\")\nboxplot(y)\nhist(y)\nplot(density(y))\nqqnorm(y)\ncat(\"multiple base plot types drawn\\n\")",
        "multiple base plot types drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1096, "Heatmaps", "Heatmaps یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Heatmaps: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Heatmaps با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Heatmaps\nx <- 1:20\ny <- x + (x %% 3)\nplot(x, y, type = \"b\")\nboxplot(y)\nhist(y)\nplot(density(y))\nqqnorm(y)\ncat(\"multiple base plot types drawn\\n\")",
        "multiple base plot types drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1097, "Contour Plots", "Contour Plots یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Contour Plots: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Contour Plots با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Contour Plots\nx <- 1:20\ny <- x + (x %% 3)\nplot(x, y, type = \"b\")\nboxplot(y)\nhist(y)\nplot(density(y))\nqqnorm(y)\ncat(\"multiple base plot types drawn\\n\")",
        "multiple base plot types drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1098, "Image Plots", "Image Plots یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Image Plots: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Image Plots با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Image Plots\nx <- 1:20\ny <- x + (x %% 3)\nplot(x, y, type = \"b\")\nboxplot(y)\nhist(y)\nplot(density(y))\nqqnorm(y)\ncat(\"multiple base plot types drawn\\n\")",
        "multiple base plot types drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1099, "QQ Plots", "QQ Plots یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["QQ Plots: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در QQ Plots با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# QQ Plots\nx <- 1:20\ny <- x + (x %% 3)\nplot(x, y, type = \"b\")\nboxplot(y)\nhist(y)\nplot(density(y))\nqqnorm(y)\ncat(\"multiple base plot types drawn\\n\")",
        "multiple base plot types drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1100, "Plot Titles", "Plot Titles یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Plot Titles: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Plot Titles با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Plot Titles\nx <- 1:3; y <- c(1, 3, 2)\nplot(x, y, main = \"Demo\", xlab = \"x\", ylab = \"y\", xlim = c(0, 4), col = \"steelblue\", pch = 19, cex = 1.2, lwd = 2, lty = 2)\nlegend(\"topleft\", legend = \"series\", pch = 19, col = \"steelblue\")\ncat(\"styled plot drawn\\n\")",
        "styled plot drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1101, "Axis Labels", "Axis Labels یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Axis Labels: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Axis Labels با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Axis Labels\nx <- 1:3; y <- c(1, 3, 2)\nplot(x, y, main = \"Demo\", xlab = \"x\", ylab = \"y\", xlim = c(0, 4), col = \"steelblue\", pch = 19, cex = 1.2, lwd = 2, lty = 2)\nlegend(\"topleft\", legend = \"series\", pch = 19, col = \"steelblue\")\ncat(\"styled plot drawn\\n\")",
        "styled plot drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1102, "Axis Limits", "Axis Limits یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Axis Limits: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Axis Limits با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Axis Limits\nx <- 1:3; y <- c(1, 3, 2)\nplot(x, y, main = \"Demo\", xlab = \"x\", ylab = \"y\", xlim = c(0, 4), col = \"steelblue\", pch = 19, cex = 1.2, lwd = 2, lty = 2)\nlegend(\"topleft\", legend = \"series\", pch = 19, col = \"steelblue\")\ncat(\"styled plot drawn\\n\")",
        "styled plot drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1103, "Axis Ticks", "Axis Ticks یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Axis Ticks: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Axis Ticks با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Axis Ticks\nx <- 1:3; y <- c(1, 3, 2)\nplot(x, y, main = \"Demo\", xlab = \"x\", ylab = \"y\", xlim = c(0, 4), col = \"steelblue\", pch = 19, cex = 1.2, lwd = 2, lty = 2)\nlegend(\"topleft\", legend = \"series\", pch = 19, col = \"steelblue\")\ncat(\"styled plot drawn\\n\")",
        "styled plot drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1104, "Plot Colors", "Plot Colors یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Plot Colors: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Plot Colors با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Plot Colors\nx <- 1:3; y <- c(1, 3, 2)\nplot(x, y, main = \"Demo\", xlab = \"x\", ylab = \"y\", xlim = c(0, 4), col = \"steelblue\", pch = 19, cex = 1.2, lwd = 2, lty = 2)\nlegend(\"topleft\", legend = \"series\", pch = 19, col = \"steelblue\")\ncat(\"styled plot drawn\\n\")",
        "styled plot drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1105, "Color Palettes", "Color Palettes یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Color Palettes: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Color Palettes با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Color Palettes\nx <- 1:3; y <- c(1, 3, 2)\nplot(x, y, main = \"Demo\", xlab = \"x\", ylab = \"y\", xlim = c(0, 4), col = \"steelblue\", pch = 19, cex = 1.2, lwd = 2, lty = 2)\nlegend(\"topleft\", legend = \"series\", pch = 19, col = \"steelblue\")\ncat(\"styled plot drawn\\n\")",
        "styled plot drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1106, "Line Types", "Line Types یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Line Types: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Line Types با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Line Types\nx <- 1:3; y <- c(1, 3, 2)\nplot(x, y, main = \"Demo\", xlab = \"x\", ylab = \"y\", xlim = c(0, 4), col = \"steelblue\", pch = 19, cex = 1.2, lwd = 2, lty = 2)\nlegend(\"topleft\", legend = \"series\", pch = 19, col = \"steelblue\")\ncat(\"styled plot drawn\\n\")",
        "styled plot drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1107, "Point Shapes", "Point Shapes یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Point Shapes: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Point Shapes با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Point Shapes\nx <- 1:3; y <- c(1, 3, 2)\nplot(x, y, main = \"Demo\", xlab = \"x\", ylab = \"y\", xlim = c(0, 4), col = \"steelblue\", pch = 19, cex = 1.2, lwd = 2, lty = 2)\nlegend(\"topleft\", legend = \"series\", pch = 19, col = \"steelblue\")\ncat(\"styled plot drawn\\n\")",
        "styled plot drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1108, "Point Sizes", "Point Sizes یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Point Sizes: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Point Sizes با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Point Sizes\nx <- 1:3; y <- c(1, 3, 2)\nplot(x, y, main = \"Demo\", xlab = \"x\", ylab = \"y\", xlim = c(0, 4), col = \"steelblue\", pch = 19, cex = 1.2, lwd = 2, lty = 2)\nlegend(\"topleft\", legend = \"series\", pch = 19, col = \"steelblue\")\ncat(\"styled plot drawn\\n\")",
        "styled plot drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1109, "Line Widths", "Line Widths یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Line Widths: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Line Widths با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Line Widths\nx <- 1:3; y <- c(1, 3, 2)\nplot(x, y, main = \"Demo\", xlab = \"x\", ylab = \"y\", xlim = c(0, 4), col = \"steelblue\", pch = 19, cex = 1.2, lwd = 2, lty = 2)\nlegend(\"topleft\", legend = \"series\", pch = 19, col = \"steelblue\")\ncat(\"styled plot drawn\\n\")",
        "styled plot drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1110, "Plot Legends", "Plot Legends یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Plot Legends: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Plot Legends با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Plot Legends\nx <- 1:3; y <- c(1, 3, 2)\nplot(x, y, main = \"Demo\", xlab = \"x\", ylab = \"y\", xlim = c(0, 4), col = \"steelblue\", pch = 19, cex = 1.2, lwd = 2, lty = 2)\nlegend(\"topleft\", legend = \"series\", pch = 19, col = \"steelblue\")\ncat(\"styled plot drawn\\n\")",
        "styled plot drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1111, "Plot Annotations", "Plot Annotations یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Plot Annotations: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Plot Annotations با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Plot Annotations\nplot(1:3, 1:3)\ntext(2, 2, \"point\", pos = 4)\nabline(h = 2, lty = 3)\ngrid()\ncat(\"annotations drawn\\n\")",
        "annotations drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1112, "Text on Plots", "Text on Plots یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Text on Plots: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Text on Plots با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Text on Plots\nplot(1:3, 1:3)\ntext(2, 2, \"point\", pos = 4)\nabline(h = 2, lty = 3)\ngrid()\ncat(\"annotations drawn\\n\")",
        "annotations drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1113, "Mathematical Annotations", "Mathematical Annotations یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Mathematical Annotations: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Mathematical Annotations با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Mathematical Annotations\nplot(1:3, 1:3)\ntext(2, 2, \"point\", pos = 4)\nabline(h = 2, lty = 3)\ngrid()\ncat(\"annotations drawn\\n\")",
        "annotations drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1114, "Grid Lines", "Grid Lines یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Grid Lines: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Grid Lines با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Grid Lines\nplot(1:3, 1:3)\ntext(2, 2, \"point\", pos = 4)\nabline(h = 2, lty = 3)\ngrid()\ncat(\"annotations drawn\\n\")",
        "annotations drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1115, "Plot Margins", "Plot Margins یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Plot Margins: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Plot Margins با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Plot Margins\npar(mfrow = c(1, 2))\nplot(1:3, 1:3)\nplot(1:3, 3:1)\npar(mfrow = c(1, 1))\ncat(\"two panels drawn\\n\")",
        "two panels drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1116, "Plot Layouts", "Plot Layouts یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Plot Layouts: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Plot Layouts با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Plot Layouts\npar(mfrow = c(1, 2))\nplot(1:3, 1:3)\nplot(1:3, 3:1)\npar(mfrow = c(1, 1))\ncat(\"two panels drawn\\n\")",
        "two panels drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1117, "Multiple Plots", "Multiple Plots یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Multiple Plots: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Multiple Plots با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Multiple Plots\npar(mfrow = c(1, 2))\nplot(1:3, 1:3)\nplot(1:3, 3:1)\npar(mfrow = c(1, 1))\ncat(\"two panels drawn\\n\")",
        "two panels drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1118, "par()", "par() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["par(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در par() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# par()\npar(mfrow = c(1, 2))\nplot(1:3, 1:3)\nplot(1:3, 3:1)\npar(mfrow = c(1, 1))\ncat(\"two panels drawn\\n\")",
        "two panels drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1119, "mfrow", "mfrow یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["mfrow: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در mfrow با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# mfrow\npar(mfrow = c(1, 2))\nplot(1:3, 1:3)\nplot(1:3, 3:1)\npar(mfrow = c(1, 1))\ncat(\"two panels drawn\\n\")",
        "two panels drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1120, "mfcol", "mfcol یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["mfcol: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در mfcol با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# mfcol\npar(mfrow = c(1, 2))\nplot(1:3, 1:3)\nplot(1:3, 3:1)\npar(mfrow = c(1, 1))\ncat(\"two panels drawn\\n\")",
        "two panels drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1121, "Layout Matrices", "Layout Matrices یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Layout Matrices: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Layout Matrices با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Layout Matrices\npar(mfrow = c(1, 2))\nplot(1:3, 1:3)\nplot(1:3, 3:1)\npar(mfrow = c(1, 1))\ncat(\"two panels drawn\\n\")",
        "two panels drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1122, "Graphics Parameters", "Graphics Parameters یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Graphics Parameters: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Graphics Parameters با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Graphics Parameters\npar(mfrow = c(1, 2))\nplot(1:3, 1:3)\nplot(1:3, 3:1)\npar(mfrow = c(1, 1))\ncat(\"two panels drawn\\n\")",
        "two panels drawn",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1123, "Plot Export", "Plot Export یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Plot Export: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Plot Export با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Plot Export\nf <- tempfile(fileext = \".pdf\")\npdf(f)\nplot(1:3, 1:3)\ndev.off()\ncat(file.exists(f), \"\\n\")\nunlink(f)",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1124, "PNG Graphics", "PNG Graphics یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["PNG Graphics: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در PNG Graphics با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# PNG Graphics\nf <- tempfile(fileext = \".png\")\npng(f, width = 200, height = 200)\nplot(1:3, 1:3)\ndev.off()\ncat(file.exists(f), \"\\n\")\nunlink(f)",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1125, "JPEG Graphics", "JPEG Graphics یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["JPEG Graphics: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در JPEG Graphics با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# JPEG Graphics\nf <- tempfile(fileext = \".png\")\npng(f, width = 200, height = 200)\nplot(1:3, 1:3)\ndev.off()\ncat(file.exists(f), \"\\n\")\nunlink(f)",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1126, "PDF Graphics", "PDF Graphics یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["PDF Graphics: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در PDF Graphics با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# PDF Graphics\nf <- tempfile(fileext = \".png\")\npng(f, width = 200, height = 200)\nplot(1:3, 1:3)\ndev.off()\ncat(file.exists(f), \"\\n\")\nunlink(f)",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1127, "SVG Graphics", "SVG Graphics یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["SVG Graphics: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در SVG Graphics با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# SVG Graphics\nf <- tempfile(fileext = \".png\")\npng(f, width = 200, height = 200)\nplot(1:3, 1:3)\ndev.off()\ncat(file.exists(f), \"\\n\")\nunlink(f)",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1128, "PostScript Graphics", "PostScript Graphics یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["PostScript Graphics: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در PostScript Graphics با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# PostScript Graphics\nf <- tempfile(fileext = \".png\")\npng(f, width = 200, height = 200)\nplot(1:3, 1:3)\ndev.off()\ncat(file.exists(f), \"\\n\")\nunlink(f)",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1129, "Graphics Devices", "Graphics Devices یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Graphics Devices: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Graphics Devices با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Graphics Devices\ncat(is.logical(capabilities(\"png\")), is.logical(capabilities(\"cairo\")), \"\\n\")",
        "TRUE TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1130, "dev.new()", "dev.new() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["dev.new(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در dev.new() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# dev.new()\nf <- tempfile(fileext = \".pdf\")\npdf(f)\nplot(1:3, 1:3)\ndev.off()\ncat(file.exists(f), \"\\n\")\nunlink(f)",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1131, "dev.off()", "dev.off() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["dev.off(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در dev.off() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# dev.off()\nf <- tempfile(fileext = \".pdf\")\npdf(f)\nplot(1:3, 1:3)\ndev.off()\ncat(file.exists(f), \"\\n\")\nunlink(f)",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1132, "ggplot2", "ggplot2 یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["ggplot2: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در ggplot2 با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# ggplot2\n# install.packages(\"ggplot2\")\nlibrary(ggplot2)\np <- ggplot(data.frame(x = 1:3, y = 1:3), aes(x, y))\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1133, "Grammar of Graphics", "Grammar of Graphics یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Grammar of Graphics: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Grammar of Graphics با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Grammar of Graphics\n# install.packages(\"ggplot2\")\nlibrary(ggplot2)\np <- ggplot(data.frame(x = 1:3, y = 1:3), aes(x, y))\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1134, "ggplot()", "ggplot() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["ggplot(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در ggplot() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# ggplot()\n# install.packages(\"ggplot2\")\nlibrary(ggplot2)\np <- ggplot(data.frame(x = 1:3, y = 1:3), aes(x, y))\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1135, "aes()", "aes() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["aes(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در aes() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# aes()\n# install.packages(\"ggplot2\")\nlibrary(ggplot2)\np <- ggplot(data.frame(x = 1:3, y = 1:3), aes(x, y))\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1136, "geom_point()", "geom_point() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["geom_point(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در geom_point() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# geom_point()\nlibrary(ggplot2)\nd <- data.frame(x = 1:5, y = c(2, 4, 3, 5, 4), g = rep(c(\"a\", \"b\"), length.out = 5))\np <- ggplot(d, aes(x, y)) + geom_point() + geom_line() + geom_smooth(se = FALSE)\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1137, "geom_line()", "geom_line() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["geom_line(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در geom_line() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# geom_line()\nlibrary(ggplot2)\nd <- data.frame(x = 1:5, y = c(2, 4, 3, 5, 4), g = rep(c(\"a\", \"b\"), length.out = 5))\np <- ggplot(d, aes(x, y)) + geom_point() + geom_line() + geom_smooth(se = FALSE)\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1138, "geom_bar()", "geom_bar() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["geom_bar(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در geom_bar() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# geom_bar()\nlibrary(ggplot2)\nd <- data.frame(x = 1:5, y = c(2, 4, 3, 5, 4), g = rep(c(\"a\", \"b\"), length.out = 5))\np <- ggplot(d, aes(x, y)) + geom_point() + geom_line() + geom_smooth(se = FALSE)\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1139, "geom_col()", "geom_col() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["geom_col(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در geom_col() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# geom_col()\nlibrary(ggplot2)\nd <- data.frame(x = 1:5, y = c(2, 4, 3, 5, 4), g = rep(c(\"a\", \"b\"), length.out = 5))\np <- ggplot(d, aes(x, y)) + geom_point() + geom_line() + geom_smooth(se = FALSE)\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1140, "geom_histogram()", "geom_histogram() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["geom_histogram(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در geom_histogram() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# geom_histogram()\nlibrary(ggplot2)\nd <- data.frame(x = 1:5, y = c(2, 4, 3, 5, 4), g = rep(c(\"a\", \"b\"), length.out = 5))\np <- ggplot(d, aes(x, y)) + geom_point() + geom_line() + geom_smooth(se = FALSE)\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1141, "geom_boxplot()", "geom_boxplot() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["geom_boxplot(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در geom_boxplot() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# geom_boxplot()\nlibrary(ggplot2)\nd <- data.frame(x = 1:5, y = c(2, 4, 3, 5, 4), g = rep(c(\"a\", \"b\"), length.out = 5))\np <- ggplot(d, aes(x, y)) + geom_point() + geom_line() + geom_smooth(se = FALSE)\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1142, "geom_violin()", "geom_violin() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["geom_violin(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در geom_violin() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# geom_violin()\nlibrary(ggplot2)\nd <- data.frame(x = 1:5, y = c(2, 4, 3, 5, 4), g = rep(c(\"a\", \"b\"), length.out = 5))\np <- ggplot(d, aes(x, y)) + geom_point() + geom_line() + geom_smooth(se = FALSE)\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1143, "geom_density()", "geom_density() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["geom_density(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در geom_density() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# geom_density()\nlibrary(ggplot2)\nd <- data.frame(x = 1:5, y = c(2, 4, 3, 5, 4), g = rep(c(\"a\", \"b\"), length.out = 5))\np <- ggplot(d, aes(x, y)) + geom_point() + geom_line() + geom_smooth(se = FALSE)\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1144, "geom_smooth()", "geom_smooth() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["geom_smooth(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در geom_smooth() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# geom_smooth()\nlibrary(ggplot2)\nd <- data.frame(x = 1:5, y = c(2, 4, 3, 5, 4), g = rep(c(\"a\", \"b\"), length.out = 5))\np <- ggplot(d, aes(x, y)) + geom_point() + geom_line() + geom_smooth(se = FALSE)\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1145, "geom_text()", "geom_text() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["geom_text(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در geom_text() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# geom_text()\nlibrary(ggplot2)\nd <- data.frame(x = 1:3, y = 1:3, label = c(\"a\", \"b\", \"c\"))\np <- ggplot(d, aes(x, y)) + geom_point() + geom_text(aes(label = label), vjust = -1)\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1146, "geom_label()", "geom_label() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["geom_label(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در geom_label() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# geom_label()\nlibrary(ggplot2)\nd <- data.frame(x = 1:3, y = 1:3, label = c(\"a\", \"b\", \"c\"))\np <- ggplot(d, aes(x, y)) + geom_point() + geom_text(aes(label = label), vjust = -1)\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1147, "geom_tile()", "geom_tile() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["geom_tile(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در geom_tile() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# geom_tile()\nlibrary(ggplot2)\nd <- data.frame(x = 1:3, y = 1:3, label = c(\"a\", \"b\", \"c\"))\np <- ggplot(d, aes(x, y)) + geom_point() + geom_text(aes(label = label), vjust = -1)\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1148, "geom_errorbar()", "geom_errorbar() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["geom_errorbar(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در geom_errorbar() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# geom_errorbar()\nlibrary(ggplot2)\nd <- data.frame(x = 1:3, y = 1:3, label = c(\"a\", \"b\", \"c\"))\np <- ggplot(d, aes(x, y)) + geom_point() + geom_text(aes(label = label), vjust = -1)\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1149, "geom_area()", "geom_area() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["geom_area(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در geom_area() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# geom_area()\nlibrary(ggplot2)\nd <- data.frame(x = 1:3, y = 1:3, label = c(\"a\", \"b\", \"c\"))\np <- ggplot(d, aes(x, y)) + geom_point() + geom_text(aes(label = label), vjust = -1)\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1150, "geom_path()", "geom_path() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["geom_path(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در geom_path() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# geom_path()\nlibrary(ggplot2)\nd <- data.frame(x = 1:3, y = 1:3, label = c(\"a\", \"b\", \"c\"))\np <- ggplot(d, aes(x, y)) + geom_point() + geom_text(aes(label = label), vjust = -1)\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1151, "geom_segment()", "geom_segment() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["geom_segment(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در geom_segment() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# geom_segment()\nlibrary(ggplot2)\nd <- data.frame(x = 1:3, y = 1:3, label = c(\"a\", \"b\", \"c\"))\np <- ggplot(d, aes(x, y)) + geom_point() + geom_text(aes(label = label), vjust = -1)\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1152, "geom_ribbon()", "geom_ribbon() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["geom_ribbon(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در geom_ribbon() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# geom_ribbon()\nlibrary(ggplot2)\nd <- data.frame(x = 1:3, y = 1:3, label = c(\"a\", \"b\", \"c\"))\np <- ggplot(d, aes(x, y)) + geom_point() + geom_text(aes(label = label), vjust = -1)\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1153, "geom_jitter()", "geom_jitter() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["geom_jitter(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در geom_jitter() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# geom_jitter()\nlibrary(ggplot2)\nd <- data.frame(x = 1:3, y = 1:3, label = c(\"a\", \"b\", \"c\"))\np <- ggplot(d, aes(x, y)) + geom_point() + geom_text(aes(label = label), vjust = -1)\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1154, "geom_dotplot()", "geom_dotplot() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["geom_dotplot(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در geom_dotplot() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# geom_dotplot()\nlibrary(ggplot2)\nd <- data.frame(x = 1:3, y = 1:3, label = c(\"a\", \"b\", \"c\"))\np <- ggplot(d, aes(x, y)) + geom_point() + geom_text(aes(label = label), vjust = -1)\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1155, "geom_freqpoly()", "geom_freqpoly() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["geom_freqpoly(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در geom_freqpoly() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# geom_freqpoly()\nlibrary(ggplot2)\nd <- data.frame(x = 1:3, y = 1:3, label = c(\"a\", \"b\", \"c\"))\np <- ggplot(d, aes(x, y)) + geom_point() + geom_text(aes(label = label), vjust = -1)\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1156, "geom_hex()", "geom_hex() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["geom_hex(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در geom_hex() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# geom_hex()\nlibrary(ggplot2)\nd <- data.frame(x = 1:3, y = 1:3, label = c(\"a\", \"b\", \"c\"))\np <- ggplot(d, aes(x, y)) + geom_point() + geom_text(aes(label = label), vjust = -1)\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1157, "geom_bin2d()", "geom_bin2d() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["geom_bin2d(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در geom_bin2d() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# geom_bin2d()\nlibrary(ggplot2)\nd <- data.frame(x = 1:3, y = 1:3, label = c(\"a\", \"b\", \"c\"))\np <- ggplot(d, aes(x, y)) + geom_point() + geom_text(aes(label = label), vjust = -1)\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1158, "facet_wrap()", "facet_wrap() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["facet_wrap(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در facet_wrap() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# facet_wrap()\nlibrary(ggplot2)\nd <- data.frame(x = 1:4, y = 1:4, g = c(\"a\", \"a\", \"b\", \"b\"))\np <- ggplot(d, aes(x, y)) + geom_point() + facet_wrap(~ g)\nq <- ggplot(d, aes(x, y)) + geom_point() + facet_grid(. ~ g)\ncat(inherits(p, \"ggplot\"), inherits(q, \"ggplot\"), \"\\n\")",
        "TRUE TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1159, "facet_grid()", "facet_grid() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["facet_grid(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در facet_grid() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# facet_grid()\nlibrary(ggplot2)\nd <- data.frame(x = 1:4, y = 1:4, g = c(\"a\", \"a\", \"b\", \"b\"))\np <- ggplot(d, aes(x, y)) + geom_point() + facet_wrap(~ g)\nq <- ggplot(d, aes(x, y)) + geom_point() + facet_grid(. ~ g)\ncat(inherits(p, \"ggplot\"), inherits(q, \"ggplot\"), \"\\n\")",
        "TRUE TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1160, "scale_x_continuous()", "scale_x_continuous() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["scale_x_continuous(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در scale_x_continuous() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# scale_x_continuous()\nlibrary(ggplot2)\nd <- data.frame(x = 1:3, y = 1:3, g = c(\"a\", \"b\", \"a\"))\np <- ggplot(d, aes(x, y, color = g)) + geom_point() + scale_color_manual(values = c(a = \"red\", b = \"blue\")) + labs(title = \"Demo\", x = \"X\", y = \"Y\")\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1161, "scale_y_continuous()", "scale_y_continuous() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["scale_y_continuous(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در scale_y_continuous() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# scale_y_continuous()\nlibrary(ggplot2)\nd <- data.frame(x = 1:3, y = 1:3, g = c(\"a\", \"b\", \"a\"))\np <- ggplot(d, aes(x, y, color = g)) + geom_point() + scale_color_manual(values = c(a = \"red\", b = \"blue\")) + labs(title = \"Demo\", x = \"X\", y = \"Y\")\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1162, "scale_color_manual()", "scale_color_manual() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["scale_color_manual(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در scale_color_manual() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# scale_color_manual()\nlibrary(ggplot2)\nd <- data.frame(x = 1:3, y = 1:3, g = c(\"a\", \"b\", \"a\"))\np <- ggplot(d, aes(x, y, color = g)) + geom_point() + scale_color_manual(values = c(a = \"red\", b = \"blue\")) + labs(title = \"Demo\", x = \"X\", y = \"Y\")\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1163, "scale_fill_manual()", "scale_fill_manual() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["scale_fill_manual(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در scale_fill_manual() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# scale_fill_manual()\nlibrary(ggplot2)\nd <- data.frame(x = 1:3, y = 1:3, g = c(\"a\", \"b\", \"a\"))\np <- ggplot(d, aes(x, y, color = g)) + geom_point() + scale_color_manual(values = c(a = \"red\", b = \"blue\")) + labs(title = \"Demo\", x = \"X\", y = \"Y\")\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1164, "labs()", "labs() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["labs(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در labs() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# labs()\nlibrary(ggplot2)\nd <- data.frame(x = 1:3, y = 1:3, g = c(\"a\", \"b\", \"a\"))\np <- ggplot(d, aes(x, y, color = g)) + geom_point() + scale_color_manual(values = c(a = \"red\", b = \"blue\")) + labs(title = \"Demo\", x = \"X\", y = \"Y\")\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1165, "theme()", "theme() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["theme(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در theme() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# theme()\nlibrary(ggplot2)\np <- ggplot(data.frame(x = 1, y = 1), aes(x, y)) + geom_point() + theme_minimal()\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1166, "theme_minimal()", "theme_minimal() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["theme_minimal(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در theme_minimal() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# theme_minimal()\nlibrary(ggplot2)\np <- ggplot(data.frame(x = 1, y = 1), aes(x, y)) + geom_point() + theme_minimal()\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1167, "theme_classic()", "theme_classic() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["theme_classic(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در theme_classic() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# theme_classic()\nlibrary(ggplot2)\np <- ggplot(data.frame(x = 1, y = 1), aes(x, y)) + geom_point() + theme_minimal()\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1168, "theme_bw()", "theme_bw() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["theme_bw(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در theme_bw() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# theme_bw()\nlibrary(ggplot2)\np <- ggplot(data.frame(x = 1, y = 1), aes(x, y)) + geom_point() + theme_minimal()\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1169, "coord_cartesian()", "coord_cartesian() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["coord_cartesian(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در coord_cartesian() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# coord_cartesian()\nlibrary(ggplot2)\np <- ggplot(data.frame(x = 1:2, y = 1:2, g = c(\"a\", \"b\")), aes(x, y, color = g)) + geom_point() + coord_cartesian(xlim = c(0, 3)) + ggtitle(\"Demo\")\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1170, "coord_flip()", "coord_flip() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["coord_flip(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در coord_flip() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# coord_flip()\nlibrary(ggplot2)\np <- ggplot(data.frame(x = 1:2, y = 1:2, g = c(\"a\", \"b\")), aes(x, y, color = g)) + geom_point() + coord_cartesian(xlim = c(0, 3)) + ggtitle(\"Demo\")\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1171, "guides()", "guides() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["guides(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در guides() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# guides()\nlibrary(ggplot2)\np <- ggplot(data.frame(x = 1:2, y = 1:2, g = c(\"a\", \"b\")), aes(x, y, color = g)) + geom_point() + coord_cartesian(xlim = c(0, 3)) + ggtitle(\"Demo\")\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1172, "guide_legend()", "guide_legend() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["guide_legend(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در guide_legend() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# guide_legend()\nlibrary(ggplot2)\np <- ggplot(data.frame(x = 1:2, y = 1:2, g = c(\"a\", \"b\")), aes(x, y, color = g)) + geom_point() + coord_cartesian(xlim = c(0, 3)) + ggtitle(\"Demo\")\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1173, "ggtitle()", "ggtitle() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["ggtitle(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در ggtitle() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# ggtitle()\nlibrary(ggplot2)\np <- ggplot(data.frame(x = 1:2, y = 1:2, g = c(\"a\", \"b\")), aes(x, y, color = g)) + geom_point() + coord_cartesian(xlim = c(0, 3)) + ggtitle(\"Demo\")\ncat(inherits(p, \"ggplot\"), \"\\n\")",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1174, "ggsave()", "ggsave() یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["ggsave(): plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در ggsave() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# ggsave()\nlibrary(ggplot2)\nf <- tempfile(fileext = \".png\")\np <- ggplot(data.frame(x = 1:2, y = 1:2), aes(x, y)) + geom_point()\nggsave(f, p, width = 2, height = 2, dpi = 72)\ncat(file.exists(f), \"\\n\")\nunlink(f)",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1175, "Plot Customization", "Plot Customization یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Plot Customization: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Plot Customization با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Plot Customization\nlibrary(ggplot2)\nf <- tempfile(fileext = \".png\")\np <- ggplot(data.frame(x = 1:2, y = 1:2), aes(x, y)) + geom_point()\nggsave(f, p, width = 2, height = 2, dpi = 72)\ncat(file.exists(f), \"\\n\")\nunlink(f)",
        "TRUE",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1176, "Interactive Visualizations", "Interactive Visualizations یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Interactive Visualizations: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Interactive Visualizations با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Interactive Visualizations\n# install.packages(c(\"plotly\", \"leaflet\", \"highcharter\"))\ncat(\"plotly, leaflet and highcharter create interactive html widgets\\n\")",
        "plotly, leaflet and highcharter create interactive html widgets",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1177, "plotly", "plotly یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["plotly: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در plotly با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# plotly\n# install.packages(c(\"plotly\", \"leaflet\", \"highcharter\"))\ncat(\"plotly, leaflet and highcharter create interactive html widgets\\n\")",
        "plotly, leaflet and highcharter create interactive html widgets",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1178, "leaflet", "leaflet یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["leaflet: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در leaflet با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# leaflet\n# install.packages(c(\"plotly\", \"leaflet\", \"highcharter\"))\ncat(\"plotly, leaflet and highcharter create interactive html widgets\\n\")",
        "plotly, leaflet and highcharter create interactive html widgets",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1179, "highcharter", "highcharter یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["highcharter: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در highcharter با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# highcharter\n# install.packages(c(\"plotly\", \"leaflet\", \"highcharter\"))\ncat(\"plotly, leaflet and highcharter create interactive html widgets\\n\")",
        "plotly, leaflet and highcharter create interactive html widgets",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

    add(1180, "Data Visualization Best Practices", "Data Visualization Best Practices یکی از درس‌های دورهٔ R است. R هم گرافیک پایه (base graphics) و هم دستور زبان گرافیک ggplot2 را برای نمودارهای آماری فراهم می‌کند.",
        ["Data Visualization Best Practices: plot() و توابع ترسیم پایه با پارامترهای گرافیکی مانند col، lty، pch، cex، lwd و par کنترل می‌شوند و دستگاه‌های PNG/PDF/SVG خروجی را ذخیره می‌کنند.","در Data Visualization Best Practices با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ggplot2 نمودار را از داده، aestheticها، geomها، facetها، scaleها و themeها می‌سازد و بسته‌های plotly/leaflet/highcharter تعامل را اضافه می‌کنند."],
        "# Data Visualization Best Practices\n# install.packages(c(\"plotly\", \"leaflet\", \"highcharter\"))\ncat(\"plotly, leaflet and highcharter create interactive html widgets\\n\")",
        "plotly, leaflet and highcharter create interactive html widgets",
        "قبل از انتخاب رنگ یا شکل، نمودار را با یک پیام روشن و محورهای برچسب‌دار طراحی کن؛ نمودار خوب سؤال را سریع‌تر از جدول پاسخ می‌دهد.");

})();
