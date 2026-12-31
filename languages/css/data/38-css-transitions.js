(function () {
    const add = cssGroup("38. CSS Transitions");

    add(1030,
        "Introduction to Transitions",
        "در این درس «Introduction to Transitions» را بررسی می‌کنیم. Transitionها تغییر تدریجی مقادیر ویژگی‌های CSS را در مدت زمان مشخص ممکن می‌کنند.",
        ["Introduction to Transitions: transition-property، transition-duration، transition-timing-function و transition-delay اجزای انتقال هستند.", "Introduction to Transitions: می‌توان چند ویژگی را هم‌زمان انتقال داد و با cubic-bezier، steps، @starting-style و allow-discrete رفتار را دقیق کنترل کرد.", "کاربرد عملی: برای حالت‌های هاور، باز و بسته شدن منو، تغییر رنگ دکمه‌ها و بازخوردهای ظریف تعاملی از transition استفاده کنید."],
        "/* Introduction to Transitions */\n.button {\n  transition-property: opacity, transform;\n  transition-duration: 220ms;\n  transition-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);\n  transition-delay: 40ms;\n}",
        "نتیجه: Introduction to Transitions با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای رعایت دسترس‌پذیری زیر @media (prefers-reduced-motion: reduce) انیمیشن‌ها و انتقال‌ها را کاهش دهید یا حذف کنید.",
        "css");

    add(1031,
        "transition",
        "در این درس «transition» را بررسی می‌کنیم. Transitionها تغییر تدریجی مقادیر ویژگی‌های CSS را در مدت زمان مشخص ممکن می‌کنند.",
        ["transition: transition-property، transition-duration، transition-timing-function و transition-delay اجزای انتقال هستند.", "transition: می‌توان چند ویژگی را هم‌زمان انتقال داد و با cubic-bezier، steps، @starting-style و allow-discrete رفتار را دقیق کنترل کرد.", "کاربرد عملی: برای حالت‌های هاور، باز و بسته شدن منو، تغییر رنگ دکمه‌ها و بازخوردهای ظریف تعاملی از transition استفاده کنید."],
        ".button {\n  transition: opacity 200ms ease, transform 200ms ease;\n}",
        "نتیجه: ویژگی transition روی عنصر نمونه اعمال می‌شود.",
        "برای رعایت دسترس‌پذیری زیر @media (prefers-reduced-motion: reduce) انیمیشن‌ها و انتقال‌ها را کاهش دهید یا حذف کنید.",
        "css");

    add(1032,
        "transition-property",
        "در این درس «transition-property» را بررسی می‌کنیم. Transitionها تغییر تدریجی مقادیر ویژگی‌های CSS را در مدت زمان مشخص ممکن می‌کنند.",
        ["transition-property: transition-property، transition-duration، transition-timing-function و transition-delay اجزای انتقال هستند.", "transition-property: می‌توان چند ویژگی را هم‌زمان انتقال داد و با cubic-bezier، steps، @starting-style و allow-discrete رفتار را دقیق کنترل کرد.", "کاربرد عملی: برای حالت‌های هاور، باز و بسته شدن منو، تغییر رنگ دکمه‌ها و بازخوردهای ظریف تعاملی از transition استفاده کنید."],
        ".button {\n  transition-property: opacity, transform;\n}",
        "نتیجه: ویژگی transition-property روی عنصر نمونه اعمال می‌شود.",
        "برای رعایت دسترس‌پذیری زیر @media (prefers-reduced-motion: reduce) انیمیشن‌ها و انتقال‌ها را کاهش دهید یا حذف کنید.",
        "css");

    add(1033,
        "transition-duration",
        "در این درس «transition-duration» را بررسی می‌کنیم. Transitionها تغییر تدریجی مقادیر ویژگی‌های CSS را در مدت زمان مشخص ممکن می‌کنند.",
        ["transition-duration: transition-property، transition-duration، transition-timing-function و transition-delay اجزای انتقال هستند.", "transition-duration: می‌توان چند ویژگی را هم‌زمان انتقال داد و با cubic-bezier، steps، @starting-style و allow-discrete رفتار را دقیق کنترل کرد.", "کاربرد عملی: برای حالت‌های هاور، باز و بسته شدن منو، تغییر رنگ دکمه‌ها و بازخوردهای ظریف تعاملی از transition استفاده کنید."],
        ".button {\n  transition-duration: 200ms;\n}",
        "نتیجه: ویژگی transition-duration روی عنصر نمونه اعمال می‌شود.",
        "برای رعایت دسترس‌پذیری زیر @media (prefers-reduced-motion: reduce) انیمیشن‌ها و انتقال‌ها را کاهش دهید یا حذف کنید.",
        "css");

    add(1034,
        "transition-timing-function",
        "در این درس «transition-timing-function» را بررسی می‌کنیم. Transitionها تغییر تدریجی مقادیر ویژگی‌های CSS را در مدت زمان مشخص ممکن می‌کنند.",
        ["transition-timing-function: transition-property، transition-duration، transition-timing-function و transition-delay اجزای انتقال هستند.", "transition-timing-function: می‌توان چند ویژگی را هم‌زمان انتقال داد و با cubic-bezier، steps، @starting-style و allow-discrete رفتار را دقیق کنترل کرد.", "کاربرد عملی: برای حالت‌های هاور، باز و بسته شدن منو، تغییر رنگ دکمه‌ها و بازخوردهای ظریف تعاملی از transition استفاده کنید."],
        ".button {\n  transition-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);\n}",
        "نتیجه: ویژگی transition-timing-function روی عنصر نمونه اعمال می‌شود.",
        "برای رعایت دسترس‌پذیری زیر @media (prefers-reduced-motion: reduce) انیمیشن‌ها و انتقال‌ها را کاهش دهید یا حذف کنید.",
        "css");

    add(1035,
        "transition-delay",
        "در این درس «transition-delay» را بررسی می‌کنیم. Transitionها تغییر تدریجی مقادیر ویژگی‌های CSS را در مدت زمان مشخص ممکن می‌کنند.",
        ["transition-delay: transition-property، transition-duration، transition-timing-function و transition-delay اجزای انتقال هستند.", "transition-delay: می‌توان چند ویژگی را هم‌زمان انتقال داد و با cubic-bezier، steps، @starting-style و allow-discrete رفتار را دقیق کنترل کرد.", "کاربرد عملی: برای حالت‌های هاور، باز و بسته شدن منو، تغییر رنگ دکمه‌ها و بازخوردهای ظریف تعاملی از transition استفاده کنید."],
        ".button {\n  transition-delay: 100ms;\n}",
        "نتیجه: ویژگی transition-delay روی عنصر نمونه اعمال می‌شود.",
        "برای رعایت دسترس‌پذیری زیر @media (prefers-reduced-motion: reduce) انیمیشن‌ها و انتقال‌ها را کاهش دهید یا حذف کنید.",
        "css");

    add(1036,
        "Linear Timing",
        "در این درس «Linear Timing» را بررسی می‌کنیم. Transitionها تغییر تدریجی مقادیر ویژگی‌های CSS را در مدت زمان مشخص ممکن می‌کنند.",
        ["Linear Timing: transition-property، transition-duration، transition-timing-function و transition-delay اجزای انتقال هستند.", "Linear Timing: می‌توان چند ویژگی را هم‌زمان انتقال داد و با cubic-bezier، steps، @starting-style و allow-discrete رفتار را دقیق کنترل کرد.", "کاربرد عملی: برای حالت‌های هاور، باز و بسته شدن منو، تغییر رنگ دکمه‌ها و بازخوردهای ظریف تعاملی از transition استفاده کنید."],
        "/* Linear Timing */\n.button {\n  transition-property: opacity, transform;\n  transition-duration: 220ms;\n  transition-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);\n  transition-delay: 40ms;\n}",
        "نتیجه: Linear Timing با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای رعایت دسترس‌پذیری زیر @media (prefers-reduced-motion: reduce) انیمیشن‌ها و انتقال‌ها را کاهش دهید یا حذف کنید.",
        "css");

    add(1037,
        "Ease Timing",
        "در این درس «Ease Timing» را بررسی می‌کنیم. Transitionها تغییر تدریجی مقادیر ویژگی‌های CSS را در مدت زمان مشخص ممکن می‌کنند.",
        ["Ease Timing: transition-property، transition-duration، transition-timing-function و transition-delay اجزای انتقال هستند.", "Ease Timing: می‌توان چند ویژگی را هم‌زمان انتقال داد و با cubic-bezier، steps، @starting-style و allow-discrete رفتار را دقیق کنترل کرد.", "کاربرد عملی: برای حالت‌های هاور، باز و بسته شدن منو، تغییر رنگ دکمه‌ها و بازخوردهای ظریف تعاملی از transition استفاده کنید."],
        "/* Ease Timing */\n.button {\n  transition-property: opacity, transform;\n  transition-duration: 220ms;\n  transition-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);\n  transition-delay: 40ms;\n}",
        "نتیجه: Ease Timing با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای رعایت دسترس‌پذیری زیر @media (prefers-reduced-motion: reduce) انیمیشن‌ها و انتقال‌ها را کاهش دهید یا حذف کنید.",
        "css");

    add(1038,
        "Ease-In Timing",
        "در این درس «Ease-In Timing» را بررسی می‌کنیم. Transitionها تغییر تدریجی مقادیر ویژگی‌های CSS را در مدت زمان مشخص ممکن می‌کنند.",
        ["Ease-In Timing: transition-property، transition-duration، transition-timing-function و transition-delay اجزای انتقال هستند.", "Ease-In Timing: می‌توان چند ویژگی را هم‌زمان انتقال داد و با cubic-bezier، steps، @starting-style و allow-discrete رفتار را دقیق کنترل کرد.", "کاربرد عملی: برای حالت‌های هاور، باز و بسته شدن منو، تغییر رنگ دکمه‌ها و بازخوردهای ظریف تعاملی از transition استفاده کنید."],
        "/* Ease-In Timing */\n.button {\n  transition-property: opacity, transform;\n  transition-duration: 220ms;\n  transition-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);\n  transition-delay: 40ms;\n}",
        "نتیجه: Ease-In Timing با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای رعایت دسترس‌پذیری زیر @media (prefers-reduced-motion: reduce) انیمیشن‌ها و انتقال‌ها را کاهش دهید یا حذف کنید.",
        "css");

    add(1039,
        "Ease-Out Timing",
        "در این درس «Ease-Out Timing» را بررسی می‌کنیم. Transitionها تغییر تدریجی مقادیر ویژگی‌های CSS را در مدت زمان مشخص ممکن می‌کنند.",
        ["Ease-Out Timing: transition-property، transition-duration، transition-timing-function و transition-delay اجزای انتقال هستند.", "Ease-Out Timing: می‌توان چند ویژگی را هم‌زمان انتقال داد و با cubic-bezier، steps، @starting-style و allow-discrete رفتار را دقیق کنترل کرد.", "کاربرد عملی: برای حالت‌های هاور، باز و بسته شدن منو، تغییر رنگ دکمه‌ها و بازخوردهای ظریف تعاملی از transition استفاده کنید."],
        "/* Ease-Out Timing */\n.button {\n  transition-property: opacity, transform;\n  transition-duration: 220ms;\n  transition-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);\n  transition-delay: 40ms;\n}",
        "نتیجه: Ease-Out Timing با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای رعایت دسترس‌پذیری زیر @media (prefers-reduced-motion: reduce) انیمیشن‌ها و انتقال‌ها را کاهش دهید یا حذف کنید.",
        "css");

    add(1040,
        "Ease-In-Out Timing",
        "در این درس «Ease-In-Out Timing» را بررسی می‌کنیم. Transitionها تغییر تدریجی مقادیر ویژگی‌های CSS را در مدت زمان مشخص ممکن می‌کنند.",
        ["Ease-In-Out Timing: transition-property، transition-duration، transition-timing-function و transition-delay اجزای انتقال هستند.", "Ease-In-Out Timing: می‌توان چند ویژگی را هم‌زمان انتقال داد و با cubic-bezier، steps، @starting-style و allow-discrete رفتار را دقیق کنترل کرد.", "کاربرد عملی: برای حالت‌های هاور، باز و بسته شدن منو، تغییر رنگ دکمه‌ها و بازخوردهای ظریف تعاملی از transition استفاده کنید."],
        "/* Ease-In-Out Timing */\n.button {\n  transition-property: opacity, transform;\n  transition-duration: 220ms;\n  transition-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);\n  transition-delay: 40ms;\n}",
        "نتیجه: Ease-In-Out Timing با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای رعایت دسترس‌پذیری زیر @media (prefers-reduced-motion: reduce) انیمیشن‌ها و انتقال‌ها را کاهش دهید یا حذف کنید.",
        "css");

    add(1041,
        "Cubic Bezier Functions",
        "در این درس «Cubic Bezier Functions» را بررسی می‌کنیم. Transitionها تغییر تدریجی مقادیر ویژگی‌های CSS را در مدت زمان مشخص ممکن می‌کنند.",
        ["Cubic Bezier Functions: transition-property، transition-duration، transition-timing-function و transition-delay اجزای انتقال هستند.", "Cubic Bezier Functions: می‌توان چند ویژگی را هم‌زمان انتقال داد و با cubic-bezier، steps، @starting-style و allow-discrete رفتار را دقیق کنترل کرد.", "کاربرد عملی: برای حالت‌های هاور، باز و بسته شدن منو، تغییر رنگ دکمه‌ها و بازخوردهای ظریف تعاملی از transition استفاده کنید."],
        "/* Cubic Bezier Functions */\n.button {\n  transition-property: opacity, transform;\n  transition-duration: 220ms;\n  transition-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);\n  transition-delay: 40ms;\n}",
        "نتیجه: Cubic Bezier Functions با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای رعایت دسترس‌پذیری زیر @media (prefers-reduced-motion: reduce) انیمیشن‌ها و انتقال‌ها را کاهش دهید یا حذف کنید.",
        "css");

    add(1042,
        "Steps Timing Function",
        "در این درس «Steps Timing Function» را بررسی می‌کنیم. Transitionها تغییر تدریجی مقادیر ویژگی‌های CSS را در مدت زمان مشخص ممکن می‌کنند.",
        ["Steps Timing Function: transition-property، transition-duration، transition-timing-function و transition-delay اجزای انتقال هستند.", "Steps Timing Function: می‌توان چند ویژگی را هم‌زمان انتقال داد و با cubic-bezier، steps، @starting-style و allow-discrete رفتار را دقیق کنترل کرد.", "کاربرد عملی: برای حالت‌های هاور، باز و بسته شدن منو، تغییر رنگ دکمه‌ها و بازخوردهای ظریف تعاملی از transition استفاده کنید."],
        "/* Steps Timing Function */\n.button {\n  transition-property: opacity, transform;\n  transition-duration: 220ms;\n  transition-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);\n  transition-delay: 40ms;\n}",
        "نتیجه: Steps Timing Function با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای رعایت دسترس‌پذیری زیر @media (prefers-reduced-motion: reduce) انیمیشن‌ها و انتقال‌ها را کاهش دهید یا حذف کنید.",
        "css");

    add(1043,
        "Multiple Transitions",
        "در این درس «Multiple Transitions» را بررسی می‌کنیم. Transitionها تغییر تدریجی مقادیر ویژگی‌های CSS را در مدت زمان مشخص ممکن می‌کنند.",
        ["Multiple Transitions: transition-property، transition-duration، transition-timing-function و transition-delay اجزای انتقال هستند.", "Multiple Transitions: می‌توان چند ویژگی را هم‌زمان انتقال داد و با cubic-bezier، steps، @starting-style و allow-discrete رفتار را دقیق کنترل کرد.", "کاربرد عملی: برای حالت‌های هاور، باز و بسته شدن منو، تغییر رنگ دکمه‌ها و بازخوردهای ظریف تعاملی از transition استفاده کنید."],
        "/* Multiple Transitions */\n.button {\n  transition-property: opacity, transform;\n  transition-duration: 220ms;\n  transition-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);\n  transition-delay: 40ms;\n}",
        "نتیجه: Multiple Transitions با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای رعایت دسترس‌پذیری زیر @media (prefers-reduced-motion: reduce) انیمیشن‌ها و انتقال‌ها را کاهش دهید یا حذف کنید.",
        "css");

    add(1044,
        "Transitioning Colors",
        "در این درس «Transitioning Colors» را بررسی می‌کنیم. Transitionها تغییر تدریجی مقادیر ویژگی‌های CSS را در مدت زمان مشخص ممکن می‌کنند.",
        ["Transitioning Colors: transition-property، transition-duration، transition-timing-function و transition-delay اجزای انتقال هستند.", "Transitioning Colors: می‌توان چند ویژگی را هم‌زمان انتقال داد و با cubic-bezier، steps، @starting-style و allow-discrete رفتار را دقیق کنترل کرد.", "کاربرد عملی: برای حالت‌های هاور، باز و بسته شدن منو، تغییر رنگ دکمه‌ها و بازخوردهای ظریف تعاملی از transition استفاده کنید."],
        "/* Transitioning Colors */\n.button {\n  transition-property: opacity, transform;\n  transition-duration: 220ms;\n  transition-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);\n  transition-delay: 40ms;\n}",
        "نتیجه: Transitioning Colors با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای رعایت دسترس‌پذیری زیر @media (prefers-reduced-motion: reduce) انیمیشن‌ها و انتقال‌ها را کاهش دهید یا حذف کنید.",
        "css");

    add(1045,
        "Transitioning Dimensions",
        "در این درس «Transitioning Dimensions» را بررسی می‌کنیم. Transitionها تغییر تدریجی مقادیر ویژگی‌های CSS را در مدت زمان مشخص ممکن می‌کنند.",
        ["Transitioning Dimensions: transition-property، transition-duration، transition-timing-function و transition-delay اجزای انتقال هستند.", "Transitioning Dimensions: می‌توان چند ویژگی را هم‌زمان انتقال داد و با cubic-bezier، steps، @starting-style و allow-discrete رفتار را دقیق کنترل کرد.", "کاربرد عملی: برای حالت‌های هاور، باز و بسته شدن منو، تغییر رنگ دکمه‌ها و بازخوردهای ظریف تعاملی از transition استفاده کنید."],
        "/* Transitioning Dimensions */\n.button {\n  transition-property: opacity, transform;\n  transition-duration: 220ms;\n  transition-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);\n  transition-delay: 40ms;\n}",
        "نتیجه: Transitioning Dimensions با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای رعایت دسترس‌پذیری زیر @media (prefers-reduced-motion: reduce) انیمیشن‌ها و انتقال‌ها را کاهش دهید یا حذف کنید.",
        "css");

    add(1046,
        "Transitioning Transforms",
        "در این درس «Transitioning Transforms» را بررسی می‌کنیم. Transitionها تغییر تدریجی مقادیر ویژگی‌های CSS را در مدت زمان مشخص ممکن می‌کنند.",
        ["Transitioning Transforms: transition-property، transition-duration، transition-timing-function و transition-delay اجزای انتقال هستند.", "Transitioning Transforms: می‌توان چند ویژگی را هم‌زمان انتقال داد و با cubic-bezier، steps، @starting-style و allow-discrete رفتار را دقیق کنترل کرد.", "کاربرد عملی: برای حالت‌های هاور، باز و بسته شدن منو، تغییر رنگ دکمه‌ها و بازخوردهای ظریف تعاملی از transition استفاده کنید."],
        "/* Transitioning Transforms */\n.button {\n  transition-property: opacity, transform;\n  transition-duration: 220ms;\n  transition-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);\n  transition-delay: 40ms;\n}",
        "نتیجه: Transitioning Transforms با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای رعایت دسترس‌پذیری زیر @media (prefers-reduced-motion: reduce) انیمیشن‌ها و انتقال‌ها را کاهش دهید یا حذف کنید.",
        "css");

    add(1047,
        "Transitioning Opacity",
        "در این درس «Transitioning Opacity» را بررسی می‌کنیم. Transitionها تغییر تدریجی مقادیر ویژگی‌های CSS را در مدت زمان مشخص ممکن می‌کنند.",
        ["Transitioning Opacity: transition-property، transition-duration، transition-timing-function و transition-delay اجزای انتقال هستند.", "Transitioning Opacity: می‌توان چند ویژگی را هم‌زمان انتقال داد و با cubic-bezier، steps، @starting-style و allow-discrete رفتار را دقیق کنترل کرد.", "کاربرد عملی: برای حالت‌های هاور، باز و بسته شدن منو، تغییر رنگ دکمه‌ها و بازخوردهای ظریف تعاملی از transition استفاده کنید."],
        "/* Transitioning Opacity */\n.button {\n  transition-property: opacity, transform;\n  transition-duration: 220ms;\n  transition-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);\n  transition-delay: 40ms;\n}",
        "نتیجه: Transitioning Opacity با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای رعایت دسترس‌پذیری زیر @media (prefers-reduced-motion: reduce) انیمیشن‌ها و انتقال‌ها را کاهش دهید یا حذف کنید.",
        "css");

    add(1048,
        "Discrete Property Transitions",
        "در این درس «Discrete Property Transitions» را بررسی می‌کنیم. Transitionها تغییر تدریجی مقادیر ویژگی‌های CSS را در مدت زمان مشخص ممکن می‌کنند.",
        ["Discrete Property Transitions: transition-property، transition-duration، transition-timing-function و transition-delay اجزای انتقال هستند.", "Discrete Property Transitions: می‌توان چند ویژگی را هم‌زمان انتقال داد و با cubic-bezier، steps، @starting-style و allow-discrete رفتار را دقیق کنترل کرد.", "کاربرد عملی: برای حالت‌های هاور، باز و بسته شدن منو، تغییر رنگ دکمه‌ها و بازخوردهای ظریف تعاملی از transition استفاده کنید."],
        "/* Discrete Property Transitions */\n.button {\n  transition-property: opacity, transform;\n  transition-duration: 220ms;\n  transition-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);\n  transition-delay: 40ms;\n}",
        "نتیجه: Discrete Property Transitions با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای رعایت دسترس‌پذیری زیر @media (prefers-reduced-motion: reduce) انیمیشن‌ها و انتقال‌ها را کاهش دهید یا حذف کنید.",
        "css");

    add(1049,
        "@starting-style",
        "در این درس «@starting-style» را بررسی می‌کنیم. Transitionها تغییر تدریجی مقادیر ویژگی‌های CSS را در مدت زمان مشخص ممکن می‌کنند.",
        ["@starting-style: transition-property، transition-duration، transition-timing-function و transition-delay اجزای انتقال هستند.", "@starting-style: می‌توان چند ویژگی را هم‌زمان انتقال داد و با cubic-bezier، steps، @starting-style و allow-discrete رفتار را دقیق کنترل کرد.", "کاربرد عملی: برای حالت‌های هاور، باز و بسته شدن منو، تغییر رنگ دکمه‌ها و بازخوردهای ظریف تعاملی از transition استفاده کنید."],
        ".dialog[open] {\n  opacity: 1;\n  transform: scale(1);\n  transition: opacity 200ms, transform 200ms;\n}\n@starting-style {\n  .dialog[open] {\n    opacity: 0;\n    transform: scale(0.96);\n  }\n}",
        "نتیجه: دستور @starting-style در CSS استفاده می‌شود.",
        "برای رعایت دسترس‌پذیری زیر @media (prefers-reduced-motion: reduce) انیمیشن‌ها و انتقال‌ها را کاهش دهید یا حذف کنید.",
        "css");

    add(1050,
        "allow-discrete",
        "در این درس «allow-discrete» را بررسی می‌کنیم. Transitionها تغییر تدریجی مقادیر ویژگی‌های CSS را در مدت زمان مشخص ممکن می‌کنند.",
        ["allow-discrete: transition-property، transition-duration، transition-timing-function و transition-delay اجزای انتقال هستند.", "allow-discrete: می‌توان چند ویژگی را هم‌زمان انتقال داد و با cubic-bezier، steps، @starting-style و allow-discrete رفتار را دقیق کنترل کرد.", "کاربرد عملی: برای حالت‌های هاور، باز و بسته شدن منو، تغییر رنگ دکمه‌ها و بازخوردهای ظریف تعاملی از transition استفاده کنید."],
        ".dialog {\n  transition: display 200ms allow-discrete, overlay 200ms allow-discrete;\n}",
        "نتیجه: allow-discrete در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "برای رعایت دسترس‌پذیری زیر @media (prefers-reduced-motion: reduce) انیمیشن‌ها و انتقال‌ها را کاهش دهید یا حذف کنید.",
        "css");

    add(1051,
        "Transition Events",
        "در این درس «Transition Events» را بررسی می‌کنیم. Transitionها تغییر تدریجی مقادیر ویژگی‌های CSS را در مدت زمان مشخص ممکن می‌کنند.",
        ["Transition Events: transition-property، transition-duration، transition-timing-function و transition-delay اجزای انتقال هستند.", "Transition Events: می‌توان چند ویژگی را هم‌زمان انتقال داد و با cubic-bezier، steps، @starting-style و allow-discrete رفتار را دقیق کنترل کرد.", "کاربرد عملی: برای حالت‌های هاور، باز و بسته شدن منو، تغییر رنگ دکمه‌ها و بازخوردهای ظریف تعاملی از transition استفاده کنید."],
        ".fade {\n  transition: opacity 250ms ease;\n}\n/* element.addEventListener(\"transitionend\", handler) */",
        "نتیجه: Transition Events در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "برای رعایت دسترس‌پذیری زیر @media (prefers-reduced-motion: reduce) انیمیشن‌ها و انتقال‌ها را کاهش دهید یا حذف کنید.",
        "css");

    add(1052,
        "Transition Performance",
        "در این درس «Transition Performance» را بررسی می‌کنیم. Transitionها تغییر تدریجی مقادیر ویژگی‌های CSS را در مدت زمان مشخص ممکن می‌کنند.",
        ["Transition Performance: transition-property، transition-duration، transition-timing-function و transition-delay اجزای انتقال هستند.", "Transition Performance: می‌توان چند ویژگی را هم‌زمان انتقال داد و با cubic-bezier، steps، @starting-style و allow-discrete رفتار را دقیق کنترل کرد.", "کاربرد عملی: برای حالت‌های هاور، باز و بسته شدن منو، تغییر رنگ دکمه‌ها و بازخوردهای ظریف تعاملی از transition استفاده کنید."],
        "/* Transition Performance */\n.button {\n  transition-property: opacity, transform;\n  transition-duration: 220ms;\n  transition-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);\n  transition-delay: 40ms;\n}",
        "نتیجه: Transition Performance با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای رعایت دسترس‌پذیری زیر @media (prefers-reduced-motion: reduce) انیمیشن‌ها و انتقال‌ها را کاهش دهید یا حذف کنید.",
        "css");

    add(1053,
        "Transition Accessibility",
        "در این درس «Transition Accessibility» را بررسی می‌کنیم. Transitionها تغییر تدریجی مقادیر ویژگی‌های CSS را در مدت زمان مشخص ممکن می‌کنند.",
        ["Transition Accessibility: transition-property، transition-duration، transition-timing-function و transition-delay اجزای انتقال هستند.", "Transition Accessibility: می‌توان چند ویژگی را هم‌زمان انتقال داد و با cubic-bezier، steps، @starting-style و allow-discrete رفتار را دقیق کنترل کرد.", "کاربرد عملی: برای حالت‌های هاور، باز و بسته شدن منو، تغییر رنگ دکمه‌ها و بازخوردهای ظریف تعاملی از transition استفاده کنید."],
        "/* Transition Accessibility */\n.button {\n  transition-property: opacity, transform;\n  transition-duration: 220ms;\n  transition-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);\n  transition-delay: 40ms;\n}",
        "نتیجه: Transition Accessibility با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای رعایت دسترس‌پذیری زیر @media (prefers-reduced-motion: reduce) انیمیشن‌ها و انتقال‌ها را کاهش دهید یا حذف کنید.",
        "css");

    add(1054,
        "Transition Best Practices",
        "در این درس «Transition Best Practices» را بررسی می‌کنیم. Transitionها تغییر تدریجی مقادیر ویژگی‌های CSS را در مدت زمان مشخص ممکن می‌کنند.",
        ["Transition Best Practices: transition-property، transition-duration، transition-timing-function و transition-delay اجزای انتقال هستند.", "Transition Best Practices: می‌توان چند ویژگی را هم‌زمان انتقال داد و با cubic-bezier، steps، @starting-style و allow-discrete رفتار را دقیق کنترل کرد.", "کاربرد عملی: برای حالت‌های هاور، باز و بسته شدن منو، تغییر رنگ دکمه‌ها و بازخوردهای ظریف تعاملی از transition استفاده کنید."],
        "/* Transition Best Practices */\n.button {\n  transition-property: opacity, transform;\n  transition-duration: 220ms;\n  transition-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);\n  transition-delay: 40ms;\n}",
        "نتیجه: Transition Best Practices با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای رعایت دسترس‌پذیری زیر @media (prefers-reduced-motion: reduce) انیمیشن‌ها و انتقال‌ها را کاهش دهید یا حذف کنید.",
        "css");

})();
