(function () {
    const add = cssGroup("13. CSS Backgrounds");

    add(344,
        "Introduction to Backgrounds",
        "در این درس «Introduction to Backgrounds» را بررسی می‌کنیم. ویژگی‌های پس‌زمینه رنگ، تصویر، تکرار، موقعیت، اندازه و لایه‌های مختلف را روی عناصر کنترل می‌کنند.",
        ["Introduction to Backgrounds: background-color، background-image، background-repeat، background-position و background-size اجزای اصلی هستند.", "Introduction to Backgrounds: می‌توان چند تصویر پس‌زمینه را لایه‌بندی کرد و با background-clip، background-origin و blend mode ظاهر را تغییر داد.", "کاربرد عملی: برای هدرهای تصویری، الگوهای تزئینی، پوشش‌های گرادیانی و کارت‌های لایه‌ای از ویژگی‌های پس‌زمینه استفاده کنید."],
        ".hero {\n  background: #0f172a url(\"stars.jpg\") center / cover no-repeat;\n  color: #ffffff;\n}",
        "نتیجه: پس‌زمینه با تصویر، موقعیت و اندازه اعمال می‌شود.",
        "تصاویر سنگین پس‌زمینه را بهینه کنید و برای متن روی تصویر از لایهٔ پوششی و کنتراست کافی استفاده نمایید.",
        "css");

    add(345,
        "background-color",
        "در این درس «background-color» را بررسی می‌کنیم. ویژگی‌های پس‌زمینه رنگ، تصویر، تکرار، موقعیت، اندازه و لایه‌های مختلف را روی عناصر کنترل می‌کنند.",
        ["background-color: background-color، background-image، background-repeat، background-position و background-size اجزای اصلی هستند.", "background-color: می‌توان چند تصویر پس‌زمینه را لایه‌بندی کرد و با background-clip، background-origin و blend mode ظاهر را تغییر داد.", "کاربرد عملی: برای هدرهای تصویری، الگوهای تزئینی، پوشش‌های گرادیانی و کارت‌های لایه‌ای از ویژگی‌های پس‌زمینه استفاده کنید."],
        ".hero {\n  background-color: #dbeafe;\n}",
        "نتیجه: ویژگی background-color روی عنصر نمونه اعمال می‌شود.",
        "تصاویر سنگین پس‌زمینه را بهینه کنید و برای متن روی تصویر از لایهٔ پوششی و کنتراست کافی استفاده نمایید.",
        "css");

    add(346,
        "background-image",
        "در این درس «background-image» را بررسی می‌کنیم. ویژگی‌های پس‌زمینه رنگ، تصویر، تکرار، موقعیت، اندازه و لایه‌های مختلف را روی عناصر کنترل می‌کنند.",
        ["background-image: background-color، background-image، background-repeat، background-position و background-size اجزای اصلی هستند.", "background-image: می‌توان چند تصویر پس‌زمینه را لایه‌بندی کرد و با background-clip، background-origin و blend mode ظاهر را تغییر داد.", "کاربرد عملی: برای هدرهای تصویری، الگوهای تزئینی، پوشش‌های گرادیانی و کارت‌های لایه‌ای از ویژگی‌های پس‌زمینه استفاده کنید."],
        ".hero {\n  background-image: linear-gradient(135deg, #2563eb, #7c3aed);\n}",
        "نتیجه: ویژگی background-image روی عنصر نمونه اعمال می‌شود.",
        "تصاویر سنگین پس‌زمینه را بهینه کنید و برای متن روی تصویر از لایهٔ پوششی و کنتراست کافی استفاده نمایید.",
        "css");

    add(347,
        "background-repeat",
        "در این درس «background-repeat» را بررسی می‌کنیم. ویژگی‌های پس‌زمینه رنگ، تصویر، تکرار، موقعیت، اندازه و لایه‌های مختلف را روی عناصر کنترل می‌کنند.",
        ["background-repeat: background-color، background-image، background-repeat، background-position و background-size اجزای اصلی هستند.", "background-repeat: می‌توان چند تصویر پس‌زمینه را لایه‌بندی کرد و با background-clip، background-origin و blend mode ظاهر را تغییر داد.", "کاربرد عملی: برای هدرهای تصویری، الگوهای تزئینی، پوشش‌های گرادیانی و کارت‌های لایه‌ای از ویژگی‌های پس‌زمینه استفاده کنید."],
        ".hero {\n  background-repeat: no-repeat;\n}",
        "نتیجه: ویژگی background-repeat روی عنصر نمونه اعمال می‌شود.",
        "تصاویر سنگین پس‌زمینه را بهینه کنید و برای متن روی تصویر از لایهٔ پوششی و کنتراست کافی استفاده نمایید.",
        "css");

    add(348,
        "background-attachment",
        "در این درس «background-attachment» را بررسی می‌کنیم. ویژگی‌های پس‌زمینه رنگ، تصویر، تکرار، موقعیت، اندازه و لایه‌های مختلف را روی عناصر کنترل می‌کنند.",
        ["background-attachment: background-color، background-image، background-repeat، background-position و background-size اجزای اصلی هستند.", "background-attachment: می‌توان چند تصویر پس‌زمینه را لایه‌بندی کرد و با background-clip، background-origin و blend mode ظاهر را تغییر داد.", "کاربرد عملی: برای هدرهای تصویری، الگوهای تزئینی، پوشش‌های گرادیانی و کارت‌های لایه‌ای از ویژگی‌های پس‌زمینه استفاده کنید."],
        ".hero {\n  background-attachment: fixed;\n}",
        "نتیجه: ویژگی background-attachment روی عنصر نمونه اعمال می‌شود.",
        "تصاویر سنگین پس‌زمینه را بهینه کنید و برای متن روی تصویر از لایهٔ پوششی و کنتراست کافی استفاده نمایید.",
        "css");

    add(349,
        "background-position",
        "در این درس «background-position» را بررسی می‌کنیم. ویژگی‌های پس‌زمینه رنگ، تصویر، تکرار، موقعیت، اندازه و لایه‌های مختلف را روی عناصر کنترل می‌کنند.",
        ["background-position: background-color، background-image، background-repeat، background-position و background-size اجزای اصلی هستند.", "background-position: می‌توان چند تصویر پس‌زمینه را لایه‌بندی کرد و با background-clip، background-origin و blend mode ظاهر را تغییر داد.", "کاربرد عملی: برای هدرهای تصویری، الگوهای تزئینی، پوشش‌های گرادیانی و کارت‌های لایه‌ای از ویژگی‌های پس‌زمینه استفاده کنید."],
        ".hero {\n  background-position: center center;\n}",
        "نتیجه: ویژگی background-position روی عنصر نمونه اعمال می‌شود.",
        "تصاویر سنگین پس‌زمینه را بهینه کنید و برای متن روی تصویر از لایهٔ پوششی و کنتراست کافی استفاده نمایید.",
        "css");

    add(350,
        "background-size",
        "در این درس «background-size» را بررسی می‌کنیم. ویژگی‌های پس‌زمینه رنگ، تصویر، تکرار، موقعیت، اندازه و لایه‌های مختلف را روی عناصر کنترل می‌کنند.",
        ["background-size: background-color، background-image، background-repeat، background-position و background-size اجزای اصلی هستند.", "background-size: می‌توان چند تصویر پس‌زمینه را لایه‌بندی کرد و با background-clip، background-origin و blend mode ظاهر را تغییر داد.", "کاربرد عملی: برای هدرهای تصویری، الگوهای تزئینی، پوشش‌های گرادیانی و کارت‌های لایه‌ای از ویژگی‌های پس‌زمینه استفاده کنید."],
        ".hero {\n  background-size: cover;\n}",
        "نتیجه: ویژگی background-size روی عنصر نمونه اعمال می‌شود.",
        "تصاویر سنگین پس‌زمینه را بهینه کنید و برای متن روی تصویر از لایهٔ پوششی و کنتراست کافی استفاده نمایید.",
        "css");

    add(351,
        "background-origin",
        "در این درس «background-origin» را بررسی می‌کنیم. ویژگی‌های پس‌زمینه رنگ، تصویر، تکرار، موقعیت، اندازه و لایه‌های مختلف را روی عناصر کنترل می‌کنند.",
        ["background-origin: background-color، background-image، background-repeat، background-position و background-size اجزای اصلی هستند.", "background-origin: می‌توان چند تصویر پس‌زمینه را لایه‌بندی کرد و با background-clip، background-origin و blend mode ظاهر را تغییر داد.", "کاربرد عملی: برای هدرهای تصویری، الگوهای تزئینی، پوشش‌های گرادیانی و کارت‌های لایه‌ای از ویژگی‌های پس‌زمینه استفاده کنید."],
        ".hero {\n  background-origin: content-box;\n}",
        "نتیجه: ویژگی background-origin روی عنصر نمونه اعمال می‌شود.",
        "تصاویر سنگین پس‌زمینه را بهینه کنید و برای متن روی تصویر از لایهٔ پوششی و کنتراست کافی استفاده نمایید.",
        "css");

    add(352,
        "background-clip",
        "در این درس «background-clip» را بررسی می‌کنیم. ویژگی‌های پس‌زمینه رنگ، تصویر، تکرار، موقعیت، اندازه و لایه‌های مختلف را روی عناصر کنترل می‌کنند.",
        ["background-clip: background-color، background-image، background-repeat، background-position و background-size اجزای اصلی هستند.", "background-clip: می‌توان چند تصویر پس‌زمینه را لایه‌بندی کرد و با background-clip، background-origin و blend mode ظاهر را تغییر داد.", "کاربرد عملی: برای هدرهای تصویری، الگوهای تزئینی، پوشش‌های گرادیانی و کارت‌های لایه‌ای از ویژگی‌های پس‌زمینه استفاده کنید."],
        ".hero {\n  background-clip: padding-box;\n}",
        "نتیجه: ویژگی background-clip روی عنصر نمونه اعمال می‌شود.",
        "تصاویر سنگین پس‌زمینه را بهینه کنید و برای متن روی تصویر از لایهٔ پوششی و کنتراست کافی استفاده نمایید.",
        "css");

    add(353,
        "background Shorthand",
        "در این درس «background Shorthand» را بررسی می‌کنیم. ویژگی‌های پس‌زمینه رنگ، تصویر، تکرار، موقعیت، اندازه و لایه‌های مختلف را روی عناصر کنترل می‌کنند.",
        ["background Shorthand: background-color، background-image، background-repeat، background-position و background-size اجزای اصلی هستند.", "background Shorthand: می‌توان چند تصویر پس‌زمینه را لایه‌بندی کرد و با background-clip، background-origin و blend mode ظاهر را تغییر داد.", "کاربرد عملی: برای هدرهای تصویری، الگوهای تزئینی، پوشش‌های گرادیانی و کارت‌های لایه‌ای از ویژگی‌های پس‌زمینه استفاده کنید."],
        ".hero {\n  background: #0f172a url(\"hero.jpg\") center / cover no-repeat fixed;\n}",
        "نتیجه: ویژگی خلاصهٔ background چند مقدار را یکجا تنظیم می‌کند.",
        "تصاویر سنگین پس‌زمینه را بهینه کنید و برای متن روی تصویر از لایهٔ پوششی و کنتراست کافی استفاده نمایید.",
        "css");

    add(354,
        "Multiple Background Images",
        "در این درس «Multiple Background Images» را بررسی می‌کنیم. ویژگی‌های پس‌زمینه رنگ، تصویر، تکرار، موقعیت، اندازه و لایه‌های مختلف را روی عناصر کنترل می‌کنند.",
        ["Multiple Background Images: background-color، background-image، background-repeat، background-position و background-size اجزای اصلی هستند.", "Multiple Background Images: می‌توان چند تصویر پس‌زمینه را لایه‌بندی کرد و با background-clip، background-origin و blend mode ظاهر را تغییر داد.", "کاربرد عملی: برای هدرهای تصویری، الگوهای تزئینی، پوشش‌های گرادیانی و کارت‌های لایه‌ای از ویژگی‌های پس‌زمینه استفاده کنید."],
        ".banner {\n  background-image: url(\"pattern.svg\"), linear-gradient(135deg, #2563eb, #7c3aed);\n  background-repeat: no-repeat, no-repeat;\n}",
        "نتیجه: چند تصویر پس‌زمینه به‌صورت لایه‌ای روی هم قرار می‌گیرند.",
        "تصاویر سنگین پس‌زمینه را بهینه کنید و برای متن روی تصویر از لایهٔ پوششی و کنتراست کافی استفاده نمایید.",
        "css");

    add(355,
        "Background Layers",
        "در این درس «Background Layers» را بررسی می‌کنیم. ویژگی‌های پس‌زمینه رنگ، تصویر، تکرار، موقعیت، اندازه و لایه‌های مختلف را روی عناصر کنترل می‌کنند.",
        ["Background Layers: background-color، background-image، background-repeat، background-position و background-size اجزای اصلی هستند.", "Background Layers: می‌توان چند تصویر پس‌زمینه را لایه‌بندی کرد و با background-clip، background-origin و blend mode ظاهر را تغییر داد.", "کاربرد عملی: برای هدرهای تصویری، الگوهای تزئینی، پوشش‌های گرادیانی و کارت‌های لایه‌ای از ویژگی‌های پس‌زمینه استفاده کنید."],
        ".layered {\n  background: linear-gradient(rgba(15, 23, 42, 0.6), rgba(15, 23, 42, 0.6)), url(\"photo.jpg\") center / cover no-repeat;\n}",
        "نتیجه: لایهٔ گرادیان روی تصویر قرار می‌گیرد.",
        "تصاویر سنگین پس‌زمینه را بهینه کنید و برای متن روی تصویر از لایهٔ پوششی و کنتراست کافی استفاده نمایید.",
        "css");

    add(356,
        "Background Positioning",
        "در این درس «Background Positioning» را بررسی می‌کنیم. ویژگی‌های پس‌زمینه رنگ، تصویر، تکرار، موقعیت، اندازه و لایه‌های مختلف را روی عناصر کنترل می‌کنند.",
        ["Background Positioning: background-color، background-image، background-repeat، background-position و background-size اجزای اصلی هستند.", "Background Positioning: می‌توان چند تصویر پس‌زمینه را لایه‌بندی کرد و با background-clip، background-origin و blend mode ظاهر را تغییر داد.", "کاربرد عملی: برای هدرهای تصویری، الگوهای تزئینی، پوشش‌های گرادیانی و کارت‌های لایه‌ای از ویژگی‌های پس‌زمینه استفاده کنید."],
        ".hero {\n  background-image: url(\"hero.jpg\");\n  background-position: right 20px bottom 10px;\n  background-repeat: no-repeat;\n}",
        "نتیجه: تصویر پس‌زمینه با فاصله از گوشهٔ پایین راست قرار می‌گیرد.",
        "تصاویر سنگین پس‌زمینه را بهینه کنید و برای متن روی تصویر از لایهٔ پوششی و کنتراست کافی استفاده نمایید.",
        "css");

    add(357,
        "Background Scaling",
        "در این درس «Background Scaling» را بررسی می‌کنیم. ویژگی‌های پس‌زمینه رنگ، تصویر، تکرار، موقعیت، اندازه و لایه‌های مختلف را روی عناصر کنترل می‌کنند.",
        ["Background Scaling: background-color، background-image، background-repeat، background-position و background-size اجزای اصلی هستند.", "Background Scaling: می‌توان چند تصویر پس‌زمینه را لایه‌بندی کرد و با background-clip، background-origin و blend mode ظاهر را تغییر داد.", "کاربرد عملی: برای هدرهای تصویری، الگوهای تزئینی، پوشش‌های گرادیانی و کارت‌های لایه‌ای از ویژگی‌های پس‌زمینه استفاده کنید."],
        ".hero {\n  background-image: url(\"hero.jpg\");\n  background-size: contain;\n  background-repeat: no-repeat;\n  background-position: center;\n}",
        "نتیجه: تصویر بدون برش در کادر جا می‌شود.",
        "تصاویر سنگین پس‌زمینه را بهینه کنید و برای متن روی تصویر از لایهٔ پوششی و کنتراست کافی استفاده نمایید.",
        "css");

    add(358,
        "Background Tiling",
        "در این درس «Background Tiling» را بررسی می‌کنیم. ویژگی‌های پس‌زمینه رنگ، تصویر، تکرار، موقعیت، اندازه و لایه‌های مختلف را روی عناصر کنترل می‌کنند.",
        ["Background Tiling: background-color، background-image، background-repeat، background-position و background-size اجزای اصلی هستند.", "Background Tiling: می‌توان چند تصویر پس‌زمینه را لایه‌بندی کرد و با background-clip، background-origin و blend mode ظاهر را تغییر داد.", "کاربرد عملی: برای هدرهای تصویری، الگوهای تزئینی، پوشش‌های گرادیانی و کارت‌های لایه‌ای از ویژگی‌های پس‌زمینه استفاده کنید."],
        ".pattern {\n  background-image: url(\"dots.svg\");\n  background-repeat: repeat-x;\n  background-size: 24px 24px;\n}",
        "نتیجه: الگوی پس‌زمینه فقط در محور افقی تکرار می‌شود.",
        "تصاویر سنگین پس‌زمینه را بهینه کنید و برای متن روی تصویر از لایهٔ پوششی و کنتراست کافی استفاده نمایید.",
        "css");

    add(359,
        "Background Image Overlays",
        "در این درس «Background Image Overlays» را بررسی می‌کنیم. ویژگی‌های پس‌زمینه رنگ، تصویر، تکرار، موقعیت، اندازه و لایه‌های مختلف را روی عناصر کنترل می‌کنند.",
        ["Background Image Overlays: background-color، background-image، background-repeat، background-position و background-size اجزای اصلی هستند.", "Background Image Overlays: می‌توان چند تصویر پس‌زمینه را لایه‌بندی کرد و با background-clip، background-origin و blend mode ظاهر را تغییر داد.", "کاربرد عملی: برای هدرهای تصویری، الگوهای تزئینی، پوشش‌های گرادیانی و کارت‌های لایه‌ای از ویژگی‌های پس‌زمینه استفاده کنید."],
        ".card {\n  background: linear-gradient(rgba(37, 99, 235, 0.65), rgba(124, 58, 237, 0.65)), url(\"cover.jpg\") center / cover;\n}",
        "نتیجه: لایهٔ رنگ نیمه‌شفاف روی تصویر قرار می‌گیرد.",
        "تصاویر سنگین پس‌زمینه را بهینه کنید و برای متن روی تصویر از لایهٔ پوششی و کنتراست کافی استفاده نمایید.",
        "css");

    add(360,
        "Background Gradients",
        "در این درس «Background Gradients» را بررسی می‌کنیم. ویژگی‌های پس‌زمینه رنگ، تصویر، تکرار، موقعیت، اندازه و لایه‌های مختلف را روی عناصر کنترل می‌کنند.",
        ["Background Gradients: background-color، background-image، background-repeat، background-position و background-size اجزای اصلی هستند.", "Background Gradients: می‌توان چند تصویر پس‌زمینه را لایه‌بندی کرد و با background-clip، background-origin و blend mode ظاهر را تغییر داد.", "کاربرد عملی: برای هدرهای تصویری، الگوهای تزئینی، پوشش‌های گرادیانی و کارت‌های لایه‌ای از ویژگی‌های پس‌زمینه استفاده کنید."],
        ".hero {\n  background: radial-gradient(circle at top, #2563eb, #0f172a 70%);\n}",
        "نتیجه: پس‌زمینهٔ گرادیانی بدون فایل تصویری ساخته می‌شود.",
        "تصاویر سنگین پس‌زمینه را بهینه کنید و برای متن روی تصویر از لایهٔ پوششی و کنتراست کافی استفاده نمایید.",
        "css");

    add(361,
        "Fixed Backgrounds",
        "در این درس «Fixed Backgrounds» را بررسی می‌کنیم. ویژگی‌های پس‌زمینه رنگ، تصویر، تکرار، موقعیت، اندازه و لایه‌های مختلف را روی عناصر کنترل می‌کنند.",
        ["Fixed Backgrounds: background-color، background-image، background-repeat، background-position و background-size اجزای اصلی هستند.", "Fixed Backgrounds: می‌توان چند تصویر پس‌زمینه را لایه‌بندی کرد و با background-clip، background-origin و blend mode ظاهر را تغییر داد.", "کاربرد عملی: برای هدرهای تصویری، الگوهای تزئینی، پوشش‌های گرادیانی و کارت‌های لایه‌ای از ویژگی‌های پس‌زمینه استفاده کنید."],
        ".hero {\n  background-image: url(\"hero.jpg\");\n  background-attachment: fixed;\n  background-size: cover;\n}",
        "نتیجه: تصویر پس‌زمینه هنگام اسکرول ثابت می‌ماند.",
        "تصاویر سنگین پس‌زمینه را بهینه کنید و برای متن روی تصویر از لایهٔ پوششی و کنتراست کافی استفاده نمایید.",
        "css");

    add(362,
        "Scrollable Backgrounds",
        "در این درس «Scrollable Backgrounds» را بررسی می‌کنیم. ویژگی‌های پس‌زمینه رنگ، تصویر، تکرار، موقعیت، اندازه و لایه‌های مختلف را روی عناصر کنترل می‌کنند.",
        ["Scrollable Backgrounds: background-color، background-image، background-repeat، background-position و background-size اجزای اصلی هستند.", "Scrollable Backgrounds: می‌توان چند تصویر پس‌زمینه را لایه‌بندی کرد و با background-clip، background-origin و blend mode ظاهر را تغییر داد.", "کاربرد عملی: برای هدرهای تصویری، الگوهای تزئینی، پوشش‌های گرادیانی و کارت‌های لایه‌ای از ویژگی‌های پس‌زمینه استفاده کنید."],
        ".panel {\n  background-image: url(\"texture.png\");\n  background-attachment: local;\n  overflow: auto;\n}",
        "نتیجه: پس‌زمینه همراه با محتوای قابل اسکرول حرکت می‌کند.",
        "تصاویر سنگین پس‌زمینه را بهینه کنید و برای متن روی تصویر از لایهٔ پوششی و کنتراست کافی استفاده نمایید.",
        "css");

    add(363,
        "Background Blend Modes",
        "در این درس «Background Blend Modes» را بررسی می‌کنیم. ویژگی‌های پس‌زمینه رنگ، تصویر، تکرار، موقعیت، اندازه و لایه‌های مختلف را روی عناصر کنترل می‌کنند.",
        ["Background Blend Modes: background-color، background-image، background-repeat، background-position و background-size اجزای اصلی هستند.", "Background Blend Modes: می‌توان چند تصویر پس‌زمینه را لایه‌بندی کرد و با background-clip، background-origin و blend mode ظاهر را تغییر داد.", "کاربرد عملی: برای هدرهای تصویری، الگوهای تزئینی، پوشش‌های گرادیانی و کارت‌های لایه‌ای از ویژگی‌های پس‌زمینه استفاده کنید."],
        ".image {\n  background-image: url(\"photo.jpg\"), linear-gradient(#2563eb, #ec4899);\n  background-blend-mode: overlay;\n}",
        "نتیجه: حالت ترکیب، تصویر و گرادیان را با هم می‌آمیزد.",
        "تصاویر سنگین پس‌زمینه را بهینه کنید و برای متن روی تصویر از لایهٔ پوششی و کنتراست کافی استفاده نمایید.",
        "css");

    add(364,
        "Background Image Performance",
        "در این درس «Background Image Performance» را بررسی می‌کنیم. ویژگی‌های پس‌زمینه رنگ، تصویر، تکرار، موقعیت، اندازه و لایه‌های مختلف را روی عناصر کنترل می‌کنند.",
        ["Background Image Performance: background-color، background-image، background-repeat، background-position و background-size اجزای اصلی هستند.", "Background Image Performance: می‌توان چند تصویر پس‌زمینه را لایه‌بندی کرد و با background-clip، background-origin و blend mode ظاهر را تغییر داد.", "کاربرد عملی: برای هدرهای تصویری، الگوهای تزئینی، پوشش‌های گرادیانی و کارت‌های لایه‌ای از ویژگی‌های پس‌زمینه استفاده کنید."],
        ".hero {\n  background-image: image-set(\"hero.avif\" type(\"image/avif\"), \"hero.jpg\" type(\"image/jpeg\"));\n  background-size: cover;\n}",
        "نتیجه: image-set تصویر بهینه را بر اساس پشتیبانی مرورگر انتخاب می‌کند.",
        "تصاویر سنگین پس‌زمینه را بهینه کنید و برای متن روی تصویر از لایهٔ پوششی و کنتراست کافی استفاده نمایید.",
        "css");

    add(365,
        "Background Best Practices",
        "در این درس «Background Best Practices» را بررسی می‌کنیم. ویژگی‌های پس‌زمینه رنگ، تصویر، تکرار، موقعیت، اندازه و لایه‌های مختلف را روی عناصر کنترل می‌کنند.",
        ["Background Best Practices: background-color، background-image، background-repeat، background-position و background-size اجزای اصلی هستند.", "Background Best Practices: می‌توان چند تصویر پس‌زمینه را لایه‌بندی کرد و با background-clip، background-origin و blend mode ظاهر را تغییر داد.", "کاربرد عملی: برای هدرهای تصویری، الگوهای تزئینی، پوشش‌های گرادیانی و کارت‌های لایه‌ای از ویژگی‌های پس‌زمینه استفاده کنید."],
        ".hero {\n  background-color: #0f172a;\n  background-image: linear-gradient(rgba(15, 23, 42, 0.55), rgba(15, 23, 42, 0.55)), url(\"hero.jpg\");\n  background-size: cover;\n  background-position: center;\n}",
        "نتیجه: رنگ جایگزین، پوشش کنتراست و اندازهٔ مناسب با هم ترکیب شده‌اند.",
        "تصاویر سنگین پس‌زمینه را بهینه کنید و برای متن روی تصویر از لایهٔ پوششی و کنتراست کافی استفاده نمایید.",
        "css");

})();
