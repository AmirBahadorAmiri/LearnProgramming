(function () {
    const add = cssGroup("44. CSS At-Rules and Directives");

    add(1214,
        "Introduction to At-Rules",
        "در این درس «Introduction to At-Rules» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["Introduction to At-Rules: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "Introduction to At-Rules: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        "/* Introduction to At-Rules */\n@media (min-width: 48rem) {\n  .layout {\n    display: grid;\n    gap: 1rem;\n  }\n}",
        "نتیجه: Introduction to At-Rules با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

    add(1215,
        "@charset",
        "در این درس «@charset» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["@charset: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "@charset: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        "@charset \"UTF-8\";\n\nbody {\n  margin: 0;\n  font-family: system-ui, sans-serif;\n}",
        "نتیجه: دستور @charset در CSS استفاده می‌شود.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

    add(1216,
        "@import",
        "در این درس «@import» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["@import: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "@import: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        "/* Focus: #1216 @import */\n@import url(\"base.css\");\n@import url(\"components.css\") layer(components);\n\nbody {\n  margin: 0;\n}",
        "نتیجه: دستور @import در CSS استفاده می‌شود.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

    add(1217,
        "@namespace",
        "در این درس «@namespace» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["@namespace: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "@namespace: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        "@namespace svg url(http://www.w3.org/2000/svg);\n\nsvg|circle {\n  fill: #2563eb;\n}",
        "نتیجه: دستور @namespace در CSS استفاده می‌شود.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

    add(1218,
        "@media",
        "در این درس «@media» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["@media: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "@media: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        "@media (min-width: 48rem) {\n  .layout {\n    display: grid;\n    grid-template-columns: 16rem 1fr;\n  }\n}",
        "نتیجه: دستور @media در CSS استفاده می‌شود.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

    add(1219,
        "@supports",
        "در این درس «@supports» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["@supports: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "@supports: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        "@supports (display: grid) {\n  .layout {\n    display: grid;\n  }\n}",
        "نتیجه: دستور @supports در CSS استفاده می‌شود.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

    add(1220,
        "@container",
        "در این درس «@container» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["@container: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "@container: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        ".card-wrap {\n  container-type: inline-size;\n}\n@container (min-width: 30rem) {\n  .card {\n    display: grid;\n    grid-template-columns: 8rem 1fr;\n  }\n}",
        "نتیجه: دستور @container در CSS استفاده می‌شود.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

    add(1221,
        "@layer",
        "در این درس «@layer» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["@layer: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "@layer: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        "/* Focus: #1221 @layer */\n@layer base {\n  body { color: #1e293b; }\n}\n@layer components {\n  .card { padding: 1rem; }\n}",
        "نتیجه: قواعد داخل هر لایه گروه‌بندی می‌شوند.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

    add(1222,
        "@scope",
        "در این درس «@scope» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["@scope: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "@scope: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        "@scope (.card) to (.card__footer) {\n  h2 {\n    color: #1d4ed8;\n  }\n}",
        "نتیجه: دستور @scope در CSS استفاده می‌شود.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

    add(1223,
        "@font-face",
        "در این درس «@font-face» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["@font-face: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "@font-face: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        "/* Focus: #1223 @font-face */\n@font-face {\n  font-family: \"Brand Sans\";\n  src: url(\"brand-sans.woff2\") format(\"woff2\");\n  font-weight: 400;\n  font-style: normal;\n}",
        "نتیجه: فونت سفارشی برای استفاده در CSS تعریف می‌شود.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

    add(1224,
        "@font-feature-values",
        "در این درس «@font-feature-values» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["@font-feature-values: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "@font-feature-values: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        "@font-feature-values \"Brand Sans\" {\n  @styleset {\n    nice-style: 12;\n  }\n}",
        "نتیجه: دستور @font-feature-values در CSS استفاده می‌شود.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

    add(1225,
        "@counter-style",
        "در این درس «@counter-style» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["@counter-style: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "@counter-style: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        "@counter-style thumbs {\n  system: cyclic;\n  symbols: \"A\" \"B\" \"C\";\n  suffix: \". \";\n}\n\nul {\n  list-style-type: thumbs;\n}",
        "نتیجه: دستور @counter-style در CSS استفاده می‌شود.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

    add(1226,
        "@keyframes",
        "در این درس «@keyframes» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["@keyframes: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "@keyframes: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        "/* Focus: #1226 @keyframes */\n@keyframes fade-in {\n  from {\n    opacity: 0;\n    transform: translateY(8px);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}",
        "نتیجه: دستور @keyframes در CSS استفاده می‌شود.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

    add(1227,
        "@page",
        "در این درس «@page» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["@page: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "@page: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        "@page {\n  size: A4;\n  margin: 20mm;\n}",
        "نتیجه: دستور @page در CSS استفاده می‌شود.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

    add(1228,
        "@property",
        "در این درس «@property» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["@property: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "@property: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        "@property --brand {\n  syntax: \"<color>\";\n  inherits: false;\n  initial-value: #2563eb;\n}\n\n.button {\n  background-color: var(--brand);\n}",
        "نتیجه: دستور @property در CSS استفاده می‌شود.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

    add(1229,
        "@starting-style",
        "در این درس «@starting-style» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["@starting-style: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "@starting-style: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        "/* Focus: #1229 @starting-style */\n.dialog[open] {\n  opacity: 1;\n  transform: scale(1);\n  transition: opacity 200ms, transform 200ms;\n}\n@starting-style {\n  .dialog[open] {\n    opacity: 0;\n    transform: scale(0.96);\n  }\n}",
        "نتیجه: دستور @starting-style در CSS استفاده می‌شود.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

    add(1230,
        "@view-transition",
        "در این درس «@view-transition» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["@view-transition: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "@view-transition: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        "@view-transition {\n  navigation: auto;\n}",
        "نتیجه: دستور @view-transition در CSS استفاده می‌شود.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

    add(1231,
        "@position-try",
        "در این درس «@position-try» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["@position-try: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "@position-try: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        "@position-try --flip-block {\n  top: anchor(--trigger bottom);\n  bottom: auto;\n}",
        "نتیجه: دستور @position-try در CSS استفاده می‌شود.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

    add(1232,
        "@color-profile",
        "در این درس «@color-profile» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["@color-profile: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "@color-profile: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        "@color-profile --p3 {\n  src: url(\"p3.icc\");\n  rendering-intent: relative-colorimetric;\n}",
        "نتیجه: دستور @color-profile در CSS استفاده می‌شود.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

    add(1233,
        "@font-palette-values",
        "در این درس «@font-palette-values» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["@font-palette-values: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "@font-palette-values: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        "@font-palette-values --brand {\n  font-family: \"Brand Display\";\n  override-colors: 0 #2563eb, 1 #ffffff;\n}",
        "نتیجه: دستور @font-palette-values در CSS استفاده می‌شود.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

    add(1234,
        "@document and Historical Status",
        "در این درس «@document and Historical Status» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["@document and Historical Status: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "@document and Historical Status: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        "/* @document was a CSS Conditional Rules draft and is not supported by browsers. */\n@supports (display: grid) {\n  .layout {\n    display: grid;\n  }\n}",
        "نتیجه: دستور @document and Historical Status در CSS استفاده می‌شود.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

    add(1235,
        "At-Rule Syntax",
        "در این درس «At-Rule Syntax» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["At-Rule Syntax: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "At-Rule Syntax: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        "@media (min-width: 40rem) {\n  .box {\n    padding: 2rem;\n  }\n}",
        "نتیجه: یک at-rule با @ شروع می‌شود و در صورت نیاز بلوک آکولادی دارد.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

    add(1236,
        "Nested At-Rules",
        "در این درس «Nested At-Rules» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["Nested At-Rules: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "Nested At-Rules: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        "@layer components {\n  @media (min-width: 48rem) {\n    .card {\n      display: grid;\n    }\n  }\n}",
        "نتیجه: at-ruleها می‌توانند داخل یکدیگر قرار بگیرند.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

    add(1237,
        "Conditional Group Rules",
        "در این درس «Conditional Group Rules» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["Conditional Group Rules: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "Conditional Group Rules: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        "@supports (display: grid) and (not (display: contents)) {\n  .grid {\n    display: grid;\n  }\n}",
        "نتیجه: قواعد شرطی با @media، @supports و @container گروهی از قواعد را فعال می‌کنند.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

    add(1238,
        "Feature Queries",
        "در این درس «Feature Queries» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["Feature Queries: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "Feature Queries: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        "@supports (display: grid) {\n  .layout {\n    display: grid;\n    gap: 1rem;\n  }\n}",
        "نتیجه: @supports وجود یک قابلیت CSS را بررسی می‌کند.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

    add(1239,
        "At-Rule Best Practices",
        "در این درس «At-Rule Best Practices» را بررسی می‌کنیم. دستورهای at-rule قواعد شرطی، بارگذاری فایل‌ها، تعریف منابع و رفتار خاص صفحات را سازمان می‌دهند.",
        ["At-Rule Best Practices: @import، @charset و @namespace متادیتا و بارگذاری فایل‌های CSS را کنترل می‌کنند.", "At-Rule Best Practices: at-ruleهای شرطی و ساختاری مانند @media، @supports، @container، @layer، @scope و @font-face قواعد را گروه‌بندی یا فعال می‌کنند.", "کاربرد عملی: برای طراحی واکنش‌گرا، تشخیص قابلیت مرورگر، لایه‌بندی آبشار، تعریف فونت و استایل چاپ از at-ruleهای مناسب استفاده کنید."],
        "@layer reset, base, components, utilities;\n\n@import url(\"base.css\") layer(base);\n\n@media (prefers-reduced-motion: reduce) {\n  * {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}",
        "نتیجه: ترتیب لایه‌ها، @import در ابتدا و احترام به ترجیحات کاربر رعایت شده است.",
        "ترتیب at-ruleها مهم است؛ @import باید در ابتدای فایل و پیش از سایر قواعد قرار بگیرد و لایه‌ها را از قبل نام‌گذاری کنید.",
        "css");

})();
