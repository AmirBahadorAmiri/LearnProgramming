(function () {
    const add = cssGroup("46. CSS Container Queries and Containment");

    add(1265,
        "Introduction to Container Queries",
        "در این درس «Introduction to Container Queries» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["Introduction to Container Queries: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "Introduction to Container Queries: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        "/* Introduction to Container Queries */\n.card-wrap {\n  container-type: inline-size;\n}\n@container (min-width: 28rem) {\n  .card {\n    grid-template-columns: 8rem 1fr;\n  }\n}",
        "نتیجه: Introduction to Container Queries با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1266,
        "Container Context",
        "در این درس «Container Context» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["Container Context: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "Container Context: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        "/* Container Context */\n.card-wrap {\n  container-type: inline-size;\n}\n@container (min-width: 28rem) {\n  .card {\n    grid-template-columns: 8rem 1fr;\n  }\n}",
        "نتیجه: Container Context با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1267,
        "container-type",
        "در این درس «container-type» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["container-type: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "container-type: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        ".card {\n  container-type: inline-size;\n}",
        "نتیجه: ویژگی container-type روی عنصر نمونه اعمال می‌شود.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1268,
        "container-name",
        "در این درس «container-name» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["container-name: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "container-name: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        ".card {\n  container-name: card;\n}",
        "نتیجه: ویژگی container-name روی عنصر نمونه اعمال می‌شود.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1269,
        "container Shorthand",
        "در این درس «container Shorthand» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["container Shorthand: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "container Shorthand: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        "/* container Shorthand */\n.card-wrap {\n  container-type: inline-size;\n}\n@container (min-width: 28rem) {\n  .card {\n    grid-template-columns: 8rem 1fr;\n  }\n}",
        "نتیجه: container Shorthand با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1270,
        "@container Rule",
        "در این درس «@container Rule» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["@container Rule: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "@container Rule: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        "/* @container Rule */\n.card-wrap {\n  container-type: inline-size;\n}\n@container (min-width: 28rem) {\n  .card {\n    grid-template-columns: 8rem 1fr;\n  }\n}",
        "نتیجه: @container Rule با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1271,
        "Size Container Queries",
        "در این درس «Size Container Queries» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["Size Container Queries: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "Size Container Queries: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        "/* Size Container Queries */\n.card-wrap {\n  container-type: inline-size;\n}\n@container (min-width: 28rem) {\n  .card {\n    grid-template-columns: 8rem 1fr;\n  }\n}",
        "نتیجه: Size Container Queries با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1272,
        "Inline-Size Queries",
        "در این درس «Inline-Size Queries» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["Inline-Size Queries: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "Inline-Size Queries: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        "/* Inline-Size Queries */\n.card-wrap {\n  container-type: inline-size;\n  container-name: card;\n}\n@container card (min-width: 30rem) {\n  .card {\n    display: grid;\n    grid-template-columns: 8rem 1fr;\n  }\n}",
        "نتیجه: استایل بر اساس عرض فضای در دسترس کارت تغییر می‌کند.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1273,
        "Block-Size Queries",
        "در این درس «Block-Size Queries» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["Block-Size Queries: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "Block-Size Queries: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        "/* Block-Size Queries */\n.card-wrap {\n  container-type: inline-size;\n  container-name: card;\n}\n@container card (min-width: 30rem) {\n  .card {\n    display: grid;\n    grid-template-columns: 8rem 1fr;\n  }\n}",
        "نتیجه: استایل بر اساس عرض فضای در دسترس کارت تغییر می‌کند.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1274,
        "Container Style Queries",
        "در این درس «Container Style Queries» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["Container Style Queries: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "Container Style Queries: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        "/* Container Style Queries */\n.card-wrap {\n  container-type: inline-size;\n}\n@container (min-width: 28rem) {\n  .card {\n    grid-template-columns: 8rem 1fr;\n  }\n}",
        "نتیجه: Container Style Queries با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1275,
        "Scroll-State Queries",
        "در این درس «Scroll-State Queries» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["Scroll-State Queries: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "Scroll-State Queries: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        "/* Scroll-State Queries */\n.card-wrap {\n  container-type: inline-size;\n}\n@container (min-width: 28rem) {\n  .card {\n    grid-template-columns: 8rem 1fr;\n  }\n}",
        "نتیجه: Scroll-State Queries با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1276,
        "Container Query Units",
        "در این درس «Container Query Units» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["Container Query Units: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "Container Query Units: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        "/* Focus: #1276 Container Query Units */\n.measure {\n  padding: 4cqw 2cqh;\n}",
        "نتیجه: Container Query Units در صفحه اعمال می‌شود.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1277,
        "cqw",
        "در این درس «cqw» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["cqw: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "cqw: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        "/* Focus: #1277 cqw */\n.measure {\n  width: 60cqw;\n}",
        "نتیجه: cqw در صفحه اعمال می‌شود.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1278,
        "cqh",
        "در این درس «cqh» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["cqh: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "cqh: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        "/* Focus: #1278 cqh */\n.measure {\n  height: 40cqh;\n}",
        "نتیجه: cqh در صفحه اعمال می‌شود.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1279,
        "cqi",
        "در این درس «cqi» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["cqi: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "cqi: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        "/* Focus: #1279 cqi */\n.measure {\n  inline-size: 80cqi;\n}",
        "نتیجه: cqi در صفحه اعمال می‌شود.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1280,
        "cqb",
        "در این درس «cqb» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["cqb: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "cqb: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        "/* Focus: #1280 cqb */\n.measure {\n  block-size: 60cqb;\n}",
        "نتیجه: cqb در صفحه اعمال می‌شود.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1281,
        "cqmin",
        "در این درس «cqmin» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["cqmin: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "cqmin: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        "/* Focus: #1281 cqmin */\n.measure {\n  padding: 5cqmin;\n}",
        "نتیجه: cqmin در صفحه اعمال می‌شود.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1282,
        "cqmax",
        "در این درس «cqmax» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["cqmax: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "cqmax: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        "/* Focus: #1282 cqmax */\n.measure {\n  padding: 5cqmax;\n}",
        "نتیجه: cqmax در صفحه اعمال می‌شود.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1283,
        "CSS Containment",
        "در این درس «CSS Containment» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["CSS Containment: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "CSS Containment: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        "/* CSS Containment */\n.card-wrap {\n  container-type: inline-size;\n}\n@container (min-width: 28rem) {\n  .card {\n    grid-template-columns: 8rem 1fr;\n  }\n}",
        "نتیجه: CSS Containment با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1284,
        "contain Property",
        "در این درس «contain Property» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["contain Property: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "contain Property: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        "/* contain Property */\n.card-wrap {\n  container-type: inline-size;\n}\n@container (min-width: 28rem) {\n  .card {\n    grid-template-columns: 8rem 1fr;\n  }\n}",
        "نتیجه: contain Property با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1285,
        "contain-intrinsic-size",
        "در این درس «contain-intrinsic-size» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["contain-intrinsic-size: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "contain-intrinsic-size: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        ".card {\n  contain-intrinsic-size: auto 300px;\n}",
        "نتیجه: ویژگی contain-intrinsic-size روی عنصر نمونه اعمال می‌شود.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1286,
        "content-visibility",
        "در این درس «content-visibility» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["content-visibility: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "content-visibility: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        ".card {\n  content-visibility: auto;\n}",
        "نتیجه: ویژگی content-visibility روی عنصر نمونه اعمال می‌شود.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1287,
        "contain-intrinsic-width",
        "در این درس «contain-intrinsic-width» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["contain-intrinsic-width: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "contain-intrinsic-width: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        ".card {\n  contain-intrinsic-width: 300px;\n}",
        "نتیجه: ویژگی contain-intrinsic-width روی عنصر نمونه اعمال می‌شود.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1288,
        "contain-intrinsic-height",
        "در این درس «contain-intrinsic-height» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["contain-intrinsic-height: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "contain-intrinsic-height: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        ".card {\n  contain-intrinsic-height: 180px;\n}",
        "نتیجه: ویژگی contain-intrinsic-height روی عنصر نمونه اعمال می‌شود.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1289,
        "Containment Context",
        "در این درس «Containment Context» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["Containment Context: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "Containment Context: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        "/* Containment Context */\n.card-wrap {\n  container-type: inline-size;\n}\n@container (min-width: 28rem) {\n  .card {\n    grid-template-columns: 8rem 1fr;\n  }\n}",
        "نتیجه: Containment Context با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1290,
        "Container Queries vs Media Queries",
        "در این درس «Container Queries vs Media Queries» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["Container Queries vs Media Queries: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "Container Queries vs Media Queries: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        "/* Container Queries vs Media Queries */\n.card-wrap {\n  container-type: inline-size;\n}\n@container (min-width: 28rem) {\n  .card {\n    grid-template-columns: 8rem 1fr;\n  }\n}",
        "نتیجه: Container Queries vs Media Queries با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

    add(1291,
        "Component-Based Responsive Design",
        "در این درس «Component-Based Responsive Design» را بررسی می‌کنیم. Container queryها و containment به اجزا اجازه می‌دهند بر اساس فضای در دسترس خودشان واکنش نشان دهند و رندر را بهینه کنند.",
        ["Component-Based Responsive Design: container-type و container-name زمینهٔ کانتینر را تعریف می‌کنند و @container بر اساس اندازه یا استایل آن قواعد شرطی اعمال می‌کند.", "Component-Based Responsive Design: واحدهای cqw..cqmax اندازه را به کانتینر گره می‌زنند و contain، content-visibility و contain-intrinsic-size عملکرد رندر را بهینه می‌کنند.", "کاربرد عملی: برای کارت‌ها و کامپوننت‌های قابل استفاده در ستون‌های مختلف از container query و برای بخش‌های سنگین از content-visibility استفاده کنید."],
        "/* Component-Based Responsive Design */\n.card-wrap {\n  container-type: inline-size;\n  container-name: card;\n}\n@container card (min-width: 30rem) {\n  .card {\n    display: grid;\n    grid-template-columns: 8rem 1fr;\n  }\n}",
        "نتیجه: استایل بر اساس عرض فضای در دسترس کارت تغییر می‌کند.",
        "container query برای طراحی مستقل از viewport مناسب است اما زمینهٔ کانتینر و پشتیبانی مرورگر را در نظر بگیرید و containment را بی‌دلیل اعمال نکنید.",
        "css");

})();
