(function () {
    const add = cssGroup("39. CSS Animations");

    add(1055,
        "Introduction to CSS Animations",
        "در این درس «Introduction to CSS Animations» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["Introduction to CSS Animations: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "Introduction to CSS Animations: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        "/* Introduction to CSS Animations */\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.spinner {\n  animation: spin 1s linear infinite;\n}",
        "نتیجه: Introduction to CSS Animations با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1056,
        "@keyframes",
        "در این درس «@keyframes» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["@keyframes: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "@keyframes: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        "@keyframes fade-in {\n  from {\n    opacity: 0;\n    transform: translateY(8px);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}",
        "نتیجه: دستور @keyframes در CSS استفاده می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1057,
        "Defining Keyframes",
        "در این درس «Defining Keyframes» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["Defining Keyframes: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "Defining Keyframes: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        "/* Defining Keyframes */\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.spinner {\n  animation: spin 1s linear infinite;\n}",
        "نتیجه: Defining Keyframes با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1058,
        "from and to",
        "در این درس «from and to» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["from and to: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "from and to: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        "@keyframes pulse {\n  from {\n    opacity: 0.4;\n  }\n  to {\n    opacity: 1;\n  }\n}",
        "نتیجه: from and to در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1059,
        "Percentage Keyframes",
        "در این درس «Percentage Keyframes» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["Percentage Keyframes: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "Percentage Keyframes: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        "@keyframes bounce {\n  0%, 100% {\n    transform: translateY(0);\n  }\n  50% {\n    transform: translateY(-12px);\n  }\n}",
        "نتیجه: Percentage Keyframes در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1060,
        "animation",
        "در این درس «animation» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["animation: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "animation: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        ".button {\n  animation: fade-in 600ms ease-out both;\n}",
        "نتیجه: ویژگی animation روی عنصر نمونه اعمال می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1061,
        "animation-name",
        "در این درس «animation-name» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["animation-name: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "animation-name: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        ".button {\n  animation-name: fade-in;\n}",
        "نتیجه: ویژگی animation-name روی عنصر نمونه اعمال می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1062,
        "animation-duration",
        "در این درس «animation-duration» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["animation-duration: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "animation-duration: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        ".button {\n  animation-duration: 600ms;\n}",
        "نتیجه: ویژگی animation-duration روی عنصر نمونه اعمال می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1063,
        "animation-timing-function",
        "در این درس «animation-timing-function» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["animation-timing-function: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "animation-timing-function: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        ".button {\n  animation-timing-function: ease-in-out;\n}",
        "نتیجه: ویژگی animation-timing-function روی عنصر نمونه اعمال می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1064,
        "animation-delay",
        "در این درس «animation-delay» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["animation-delay: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "animation-delay: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        ".button {\n  animation-delay: 100ms;\n}",
        "نتیجه: ویژگی animation-delay روی عنصر نمونه اعمال می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1065,
        "animation-iteration-count",
        "در این درس «animation-iteration-count» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["animation-iteration-count: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "animation-iteration-count: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        ".button {\n  animation-iteration-count: infinite;\n}",
        "نتیجه: ویژگی animation-iteration-count روی عنصر نمونه اعمال می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1066,
        "animation-direction",
        "در این درس «animation-direction» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["animation-direction: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "animation-direction: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        ".button {\n  animation-direction: alternate;\n}",
        "نتیجه: ویژگی animation-direction روی عنصر نمونه اعمال می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1067,
        "animation-fill-mode",
        "در این درس «animation-fill-mode» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["animation-fill-mode: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "animation-fill-mode: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        ".button {\n  animation-fill-mode: both;\n}",
        "نتیجه: ویژگی animation-fill-mode روی عنصر نمونه اعمال می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1068,
        "animation-play-state",
        "در این درس «animation-play-state» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["animation-play-state: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "animation-play-state: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        ".button {\n  animation-play-state: paused;\n}",
        "نتیجه: ویژگی animation-play-state روی عنصر نمونه اعمال می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1069,
        "animation-composition",
        "در این درس «animation-composition» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["animation-composition: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "animation-composition: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        ".button {\n  animation-composition: add;\n}",
        "نتیجه: ویژگی animation-composition روی عنصر نمونه اعمال می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1070,
        "Multiple Animations",
        "در این درس «Multiple Animations» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["Multiple Animations: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "Multiple Animations: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        "/* Multiple Animations */\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.spinner {\n  animation: spin 1s linear infinite;\n}",
        "نتیجه: Multiple Animations با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1071,
        "Animation Shorthand",
        "در این درس «Animation Shorthand» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["Animation Shorthand: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "Animation Shorthand: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        "/* Animation Shorthand */\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.spinner {\n  animation: spin 1s linear infinite;\n}",
        "نتیجه: Animation Shorthand با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1072,
        "Infinite Animations",
        "در این درس «Infinite Animations» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["Infinite Animations: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "Infinite Animations: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        "/* Infinite Animations */\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.spinner {\n  animation: spin 1s linear infinite;\n}",
        "نتیجه: Infinite Animations با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1073,
        "Animation Timing Functions",
        "در این درس «Animation Timing Functions» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["Animation Timing Functions: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "Animation Timing Functions: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        ".spinner {\n  animation: spin 1s linear infinite;\n}\n.pulse {\n  animation: pulse 1.2s steps(4, end) infinite;\n}",
        "نتیجه: linear و steps سرعت انیمیشن را تعیین می‌کنند.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1074,
        "Animation Events",
        "در این درس «Animation Events» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["Animation Events: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "Animation Events: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        "/* Animation Events */\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.spinner {\n  animation: spin 1s linear infinite;\n}",
        "نتیجه: Animation Events با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1075,
        "Animation Timeline Concepts",
        "در این درس «Animation Timeline Concepts» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["Animation Timeline Concepts: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "Animation Timeline Concepts: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        "/* Animation Timeline Concepts */\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.spinner {\n  animation: spin 1s linear infinite;\n}",
        "نتیجه: Animation Timeline Concepts با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1076,
        "Scroll-Driven Animations",
        "در این درس «Scroll-Driven Animations» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["Scroll-Driven Animations: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "Scroll-Driven Animations: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        "/* Scroll-Driven Animations */\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.spinner {\n  animation: spin 1s linear infinite;\n}",
        "نتیجه: Scroll-Driven Animations با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1077,
        "View-Progress Timelines",
        "در این درس «View-Progress Timelines» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["View-Progress Timelines: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "View-Progress Timelines: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        "/* View-Progress Timelines */\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.spinner {\n  animation: spin 1s linear infinite;\n}",
        "نتیجه: View-Progress Timelines با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1078,
        "Scroll-Progress Timelines",
        "در این درس «Scroll-Progress Timelines» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["Scroll-Progress Timelines: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "Scroll-Progress Timelines: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        "/* Scroll-Progress Timelines */\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.spinner {\n  animation: spin 1s linear infinite;\n}",
        "نتیجه: Scroll-Progress Timelines با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1079,
        "animation-timeline",
        "در این درس «animation-timeline» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["animation-timeline: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "animation-timeline: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        ".button {\n  animation-timeline: scroll(root block);\n}",
        "نتیجه: ویژگی animation-timeline روی عنصر نمونه اعمال می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1080,
        "animation-range",
        "در این درس «animation-range» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["animation-range: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "animation-range: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        ".button {\n  animation-range: entry 10% cover 60%;\n}",
        "نتیجه: ویژگی animation-range روی عنصر نمونه اعمال می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1081,
        "animation-range-start",
        "در این درس «animation-range-start» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["animation-range-start: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "animation-range-start: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        ".button {\n  animation-range-start: entry 0%;\n}",
        "نتیجه: ویژگی animation-range-start روی عنصر نمونه اعمال می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1082,
        "animation-range-end",
        "در این درس «animation-range-end» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["animation-range-end: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "animation-range-end: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        ".button {\n  animation-range-end: cover 80%;\n}",
        "نتیجه: ویژگی animation-range-end روی عنصر نمونه اعمال می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1083,
        "Timeline Scope",
        "در این درس «Timeline Scope» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["Timeline Scope: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "Timeline Scope: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        "/* Timeline Scope */\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.spinner {\n  animation: spin 1s linear infinite;\n}",
        "نتیجه: Timeline Scope با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1084,
        "Animation Performance",
        "در این درس «Animation Performance» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["Animation Performance: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "Animation Performance: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        "/* Animation Performance */\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.spinner {\n  animation: spin 1s linear infinite;\n}",
        "نتیجه: Animation Performance با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1085,
        "Reduced Motion for Animations",
        "در این درس «Reduced Motion for Animations» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["Reduced Motion for Animations: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "Reduced Motion for Animations: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        "/* Reduced Motion for Animations */\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.spinner {\n  animation: spin 1s linear infinite;\n}",
        "نتیجه: Reduced Motion for Animations با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

    add(1086,
        "Animation Best Practices",
        "در این درس «Animation Best Practices» را بررسی می‌کنیم. انیمیشن‌های CSS با @keyframes و ویژگی‌های animation حرکت‌های زمان‌بندی‌شده و تکرارشدنی می‌سازند.",
        ["Animation Best Practices: animation-name، duration، timing-function، delay، iteration-count، direction و fill-mode رفتار انیمیشن را تعیین می‌کنند.", "Animation Best Practices: انیمیشن‌های اسکرول‌محور با animation-timeline و animation-range به پیشرفت اسکرول یا نمایش عنصر گره می‌خورند.", "کاربرد عملی: برای نشانگرهای بارگذاری، ورود عناصر، توجه به اعلان‌ها و افکت‌های تزئینی از انیمیشن‌های سبک استفاده کنید."],
        "/* Animation Best Practices */\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.spinner {\n  animation: spin 1s linear infinite;\n}",
        "نتیجه: Animation Best Practices با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انیمیشن‌ها را روی transform و opacity نگه دارید و حالت prefers-reduced-motion را برای کاربران حساس به حرکت پیاده کنید.",
        "css");

})();
