(function () {
    const add = htmlGroup("34. HTML Graphics: Canvas");

    add(763,
        "Introduction to Canvas",
        "در این درس «Introduction to Canvas» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Introduction to Canvas: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Introduction to Canvas: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Introduction to Canvas -->\n<canvas id=\"board\" width=\"320\" height=\"180\">مرورگر شما Canvas را پشتیبانی نمی‌کند.</canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\");\n  ctx.fillStyle = \"#2563eb\";\n  ctx.fillRect(20, 20, 120, 80);\n  ctx.fillStyle = \"white\";\n  ctx.font = \"16px sans-serif\";\n  ctx.fillText(\"Canvas\", 45, 65);\n</script>",
        "نتیجه: بوم Canvas با جاوااسکریپت ترسیم شد.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(764,
        "<canvas> Element",
        "در این درس «<canvas> Element» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["<canvas> Element: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "<canvas> Element: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: <canvas> Element -->\n<canvas id=\"board\" width=\"320\" height=\"180\" aria-label=\"بوم نقاشی\">مرورگر شما Canvas را پشتیبانی نمی‌کند.</canvas>",
        "نتیجه: عنصر canvas در یک مثال کاربردی نمایش داده شد.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(765,
        "Canvas Width and Height",
        "در این درس «Canvas Width and Height» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Canvas Width and Height: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Canvas Width and Height: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Canvas Width and Height -->\n<canvas id=\"board\" width=\"320\" height=\"180\">مرورگر شما Canvas را پشتیبانی نمی‌کند.</canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\");\n  ctx.fillStyle = \"#2563eb\";\n  ctx.fillRect(20, 20, 120, 80);\n  ctx.fillStyle = \"white\";\n  ctx.font = \"16px sans-serif\";\n  ctx.fillText(\"Canvas\", 45, 65);\n</script>",
        "نتیجه: بوم Canvas با جاوااسکریپت ترسیم شد.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(766,
        "Canvas Coordinate System",
        "در این درس «Canvas Coordinate System» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Canvas Coordinate System: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Canvas Coordinate System: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Canvas Coordinate System -->\n<canvas id=\"board\" width=\"240\" height=\"120\"></canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\");\n  ctx.fillStyle = \"#ef4444\";\n  ctx.fillRect(0, 0, 20, 20);\n  ctx.fillStyle = \"#2563eb\";\n  ctx.fillRect(220, 100, 20, 20);\n</script>",
        "نتیجه: مبدأ در گوشهٔ بالا-چپ و محور y رو به پایین است.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(767,
        "Canvas Rendering Context",
        "در این درس «Canvas Rendering Context» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Canvas Rendering Context: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Canvas Rendering Context: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Canvas Rendering Context -->\n<canvas id=\"board\" width=\"300\" height=\"80\"></canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\");\n  ctx.font = \"24px system-ui\";\n  ctx.fillStyle = \"#0f172a\";\n  ctx.fillText(\"سلام Canvas\", 30, 48);\n</script>",
        "نتیجه: متن فارسی روی بوم ترسیم شد.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(768,
        "2D Rendering Context",
        "در این درس «2D Rendering Context» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["2D Rendering Context: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "2D Rendering Context: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: 2D Rendering Context -->\n<canvas id=\"board\" width=\"300\" height=\"80\"></canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\");\n  ctx.font = \"24px system-ui\";\n  ctx.fillStyle = \"#0f172a\";\n  ctx.fillText(\"سلام Canvas\", 30, 48);\n</script>",
        "نتیجه: متن فارسی روی بوم ترسیم شد.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(769,
        "Canvas Drawing API",
        "در این درس «Canvas Drawing API» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Canvas Drawing API: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Canvas Drawing API: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Canvas Drawing API -->\n<canvas id=\"board\" width=\"240\" height=\"120\"></canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\");\n  ctx.fillStyle = \"#eff6ff\";\n  ctx.fillRect(0, 0, 240, 120);\n  ctx.fillStyle = \"#0f766e\";\n  ctx.beginPath();\n  ctx.arc(120, 60, 32, 0, Math.PI * 2);\n  ctx.fill();\n</script>",
        "نتیجه: زمینهٔ 2D بوم شکل دایره‌ای را با رنگ دلخواه رسم کرد.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(770,
        "Drawing Rectangles",
        "در این درس «Drawing Rectangles» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Drawing Rectangles: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Drawing Rectangles: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Drawing Rectangles -->\n<canvas id=\"board\" width=\"240\" height=\"120\"></canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\");\n  ctx.fillStyle = \"#dbeafe\";\n  ctx.fillRect(20, 20, 200, 80);\n  ctx.strokeStyle = \"#2563eb\";\n  ctx.lineWidth = 3;\n  ctx.strokeRect(20, 20, 200, 80);\n</script>",
        "نتیجه: مستطیل پر و دورخط‌دار روی بوم رسم شد.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(771,
        "Drawing Paths",
        "در این درس «Drawing Paths» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Drawing Paths: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Drawing Paths: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Drawing Paths -->\n<canvas id=\"board\" width=\"240\" height=\"120\"></canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\");\n  ctx.beginPath();\n  ctx.moveTo(20, 100);\n  ctx.lineTo(80, 30);\n  ctx.quadraticCurveTo(140, 120, 210, 40);\n  ctx.strokeStyle = \"#2563eb\";\n  ctx.lineWidth = 4;\n  ctx.stroke();\n</script>",
        "نتیجه: یک مسیر شامل خط و منحنی روی بوم ترسیم شد.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(772,
        "Drawing Lines",
        "در این درس «Drawing Lines» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Drawing Lines: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Drawing Lines: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Drawing Lines -->\n<canvas id=\"board\" width=\"240\" height=\"120\"></canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\");\n  ctx.beginPath();\n  ctx.moveTo(20, 100);\n  ctx.lineTo(80, 30);\n  ctx.quadraticCurveTo(140, 120, 210, 40);\n  ctx.strokeStyle = \"#2563eb\";\n  ctx.lineWidth = 4;\n  ctx.stroke();\n</script>",
        "نتیجه: یک مسیر شامل خط و منحنی روی بوم ترسیم شد.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(773,
        "Drawing Arcs",
        "در این درس «Drawing Arcs» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Drawing Arcs: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Drawing Arcs: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Drawing Arcs -->\n<canvas id=\"board\" width=\"240\" height=\"120\"></canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\");\n  ctx.beginPath();\n  ctx.moveTo(20, 100);\n  ctx.lineTo(80, 30);\n  ctx.quadraticCurveTo(140, 120, 210, 40);\n  ctx.strokeStyle = \"#2563eb\";\n  ctx.lineWidth = 4;\n  ctx.stroke();\n</script>",
        "نتیجه: یک مسیر شامل خط و منحنی روی بوم ترسیم شد.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(774,
        "Drawing Curves",
        "در این درس «Drawing Curves» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Drawing Curves: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Drawing Curves: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Drawing Curves -->\n<canvas id=\"board\" width=\"240\" height=\"120\"></canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\");\n  ctx.beginPath();\n  ctx.moveTo(20, 100);\n  ctx.lineTo(80, 30);\n  ctx.quadraticCurveTo(140, 120, 210, 40);\n  ctx.strokeStyle = \"#2563eb\";\n  ctx.lineWidth = 4;\n  ctx.stroke();\n</script>",
        "نتیجه: یک مسیر شامل خط و منحنی روی بوم ترسیم شد.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(775,
        "Drawing Text",
        "در این درس «Drawing Text» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Drawing Text: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Drawing Text: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Drawing Text -->\n<canvas id=\"board\" width=\"300\" height=\"80\"></canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\");\n  ctx.font = \"24px system-ui\";\n  ctx.fillStyle = \"#0f172a\";\n  ctx.fillText(\"سلام Canvas\", 30, 48);\n</script>",
        "نتیجه: متن فارسی روی بوم ترسیم شد.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(776,
        "Drawing Images",
        "در این درس «Drawing Images» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Drawing Images: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Drawing Images: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Drawing Images -->\n<canvas id=\"board\" width=\"240\" height=\"120\"></canvas>\n<script>\n  const canvas = document.getElementById(\"board\");\n  const ctx = canvas.getContext(\"2d\");\n  const img = new Image();\n  img.onload = () => ctx.drawImage(img, 0, 0, 120, 120);\n  img.src = \"photo.jpg\";\n</script>",
        "نتیجه: تصویر پس از بارگذاری روی بوم رسم می‌شود.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(777,
        "Drawing Gradients",
        "در این درس «Drawing Gradients» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Drawing Gradients: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Drawing Gradients: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Drawing Gradients -->\n<canvas id=\"board\" width=\"240\" height=\"80\"></canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\");\n  const g = ctx.createLinearGradient(0, 0, 240, 0);\n  g.addColorStop(0, \"#2563eb\");\n  g.addColorStop(1, \"#14b8a6\");\n  ctx.fillStyle = g;\n  ctx.fillRect(0, 0, 240, 80);\n</script>",
        "نتیجه: پس‌زمینهٔ گرادیانی از آبی به سبز روی بوم ترسیم شد.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(778,
        "Drawing Patterns",
        "در این درس «Drawing Patterns» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Drawing Patterns: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Drawing Patterns: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Drawing Patterns -->\n<canvas id=\"board\" width=\"240\" height=\"120\"></canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\");\n  const tile = document.createElement(\"canvas\");\n  tile.width = 20;\n  tile.height = 20;\n  const tctx = tile.getContext(\"2d\");\n  tctx.fillStyle = \"#93c5fd\";\n  tctx.fillRect(0, 0, 10, 10);\n  ctx.fillStyle = ctx.createPattern(tile, \"repeat\");\n  ctx.fillRect(0, 0, 240, 120);\n</script>",
        "نتیجه: الگوی تکرارشونده روی بوم رسم شد.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(779,
        "Canvas Colors and Styles",
        "در این درس «Canvas Colors and Styles» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Canvas Colors and Styles: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Canvas Colors and Styles: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Canvas Colors and Styles -->\n<canvas id=\"board\" width=\"240\" height=\"120\"></canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\");\n  ctx.fillStyle = \"#eff6ff\";\n  ctx.fillRect(0, 0, 240, 120);\n  ctx.fillStyle = \"#0f766e\";\n  ctx.beginPath();\n  ctx.arc(120, 60, 32, 0, Math.PI * 2);\n  ctx.fill();\n</script>",
        "نتیجه: زمینهٔ 2D بوم شکل دایره‌ای را با رنگ دلخواه رسم کرد.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(780,
        "Canvas Transformations",
        "در این درس «Canvas Transformations» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Canvas Transformations: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Canvas Transformations: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Canvas Transformations -->\n<canvas id=\"board\" width=\"240\" height=\"120\"></canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\");\n  ctx.translate(120, 60);\n  ctx.rotate(Math.PI / 4);\n  ctx.scale(1.2, 1.2);\n  ctx.fillStyle = \"#0f766e\";\n  ctx.fillRect(-30, -20, 60, 40);\n</script>",
        "نتیجه: تبدیل هندسی روی شکل بوم اعمال شد.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(781,
        "Canvas Rotation",
        "در این درس «Canvas Rotation» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Canvas Rotation: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Canvas Rotation: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Canvas Rotation -->\n<canvas id=\"board\" width=\"240\" height=\"120\"></canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\");\n  ctx.rotate(Math.PI / 6);\n  ctx.fillStyle = \"#0f766e\";\n  ctx.fillRect(-30, -20, 60, 40);\n</script>",
        "نتیجه: تبدیل هندسی روی شکل بوم اعمال شد.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(782,
        "Canvas Scaling",
        "در این درس «Canvas Scaling» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Canvas Scaling: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Canvas Scaling: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Canvas Scaling -->\n<canvas id=\"board\" width=\"240\" height=\"120\"></canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\");\n  ctx.scale(1.5, 1.5);\n  ctx.fillStyle = \"#0f766e\";\n  ctx.fillRect(-30, -20, 60, 40);\n</script>",
        "نتیجه: تبدیل هندسی روی شکل بوم اعمال شد.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(783,
        "Canvas Translation",
        "در این درس «Canvas Translation» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Canvas Translation: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Canvas Translation: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Canvas Translation -->\n<canvas id=\"board\" width=\"240\" height=\"120\"></canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\");\n  ctx.translate(40, 20);\n  ctx.fillStyle = \"#0f766e\";\n  ctx.fillRect(-30, -20, 60, 40);\n</script>",
        "نتیجه: تبدیل هندسی روی شکل بوم اعمال شد.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(784,
        "Canvas Clipping",
        "در این درس «Canvas Clipping» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Canvas Clipping: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Canvas Clipping: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Canvas Clipping -->\n<canvas id=\"board\" width=\"240\" height=\"120\"></canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\");\n  ctx.beginPath();\n  ctx.arc(120, 60, 40, 0, Math.PI * 2);\n  ctx.clip();\n  ctx.fillStyle = \"#f59e0b\";\n  ctx.fillRect(0, 0, 240, 120);\n</script>",
        "نتیجه: فقط ناحیهٔ دایره‌ای رنگ‌آمیزی شد و بقیه بریده شد.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(785,
        "Canvas Compositing",
        "در این درس «Canvas Compositing» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Canvas Compositing: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Canvas Compositing: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Canvas Compositing -->\n<canvas id=\"board\" width=\"240\" height=\"120\"></canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\");\n  ctx.fillStyle = \"#2563eb\";\n  ctx.fillRect(30, 30, 100, 60);\n  ctx.globalCompositeOperation = \"multiply\";\n  ctx.fillStyle = \"#f59e0b\";\n  ctx.fillRect(80, 20, 100, 60);\n</script>",
        "نتیجه: حالت ترکیب multiply رنگ دو مستطیل را ترکیب کرد.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(786,
        "Canvas Shadows",
        "در این درس «Canvas Shadows» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Canvas Shadows: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Canvas Shadows: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Canvas Shadows -->\n<canvas id=\"board\" width=\"240\" height=\"120\"></canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\");\n  ctx.shadowColor = \"rgba(0,0,0,0.35)\";\n  ctx.shadowBlur = 12;\n  ctx.shadowOffsetY = 6;\n  ctx.fillStyle = \"#2563eb\";\n  ctx.fillRect(50, 30, 120, 60);\n</script>",
        "نتیجه: مستطیل با سایهٔ نرم روی بوم نمایش داده می‌شود.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(787,
        "Canvas Pixel Manipulation",
        "در این درس «Canvas Pixel Manipulation» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Canvas Pixel Manipulation: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Canvas Pixel Manipulation: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Canvas Pixel Manipulation -->\n<canvas id=\"board\" width=\"4\" height=\"4\"></canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\");\n  const image = ctx.createImageData(2, 2);\n  image.data[0] = 255;\n  image.data[3] = 255;\n  ctx.putImageData(image, 0, 0);\n  console.log(ctx.getImageData(0, 0, 2, 2).data.length);\n</script>",
        "خروجی کنسول: 16 — چهار پیکسل با چهار کانال رنگ.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(788,
        "ImageData",
        "در این درس «ImageData» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["ImageData: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "ImageData: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: ImageData -->\n<canvas id=\"board\" width=\"240\" height=\"120\"></canvas>\n<script>\n  const canvas = document.getElementById(\"board\");\n  const ctx = canvas.getContext(\"2d\");\n  const img = new Image();\n  img.onload = () => ctx.drawImage(img, 0, 0, 120, 120);\n  img.src = \"photo.jpg\";\n</script>",
        "نتیجه: تصویر پس از بارگذاری روی بوم رسم می‌شود.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(789,
        "Canvas Animation",
        "در این درس «Canvas Animation» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Canvas Animation: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Canvas Animation: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Canvas Animation -->\n<canvas id=\"board\" width=\"240\" height=\"120\"></canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\");\n  let x = 0;\n  function frame() {\n    ctx.clearRect(0, 0, 240, 120);\n    ctx.fillRect(x, 40, 30, 30);\n    x = (x + 2) % 240;\n    requestAnimationFrame(frame);\n  }\n  requestAnimationFrame(frame);\n</script>",
        "نتیجه: مربع با هر فریم به‌آرامی روی بوم حرکت می‌کند.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(790,
        "Canvas Accessibility",
        "در این درس «Canvas Accessibility» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Canvas Accessibility: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Canvas Accessibility: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Canvas Accessibility -->\n<canvas id=\"chart\" width=\"320\" height=\"180\" role=\"img\" aria-label=\"نمودار فروش سه‌ماهه\">نمودار فروش: فروردین ۲۰، اردیبهشت ۳۵، خرداد ۵۰ میلیون تومان.</canvas>",
        "نتیجه: متن جایگزین و aria-label اطلاعات نمودار را برای صفحه‌خوان فراهم می‌کنند.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(791,
        "Canvas Performance",
        "در این درس «Canvas Performance» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Canvas Performance: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Canvas Performance: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Canvas Performance -->\n<canvas id=\"board\" width=\"240\" height=\"120\"></canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\", { alpha: false });\n  ctx.fillStyle = \"#ffffff\";\n  ctx.fillRect(0, 0, 240, 120);\n  // ترسیم را در یک فریم گروه‌بندی کنید و از تغییر مکرر اندازه جلوگیری کنید.\n</script>",
        "نتیجه: زمینهٔ ساده و ترسیم دسته‌ای کارایی بوم را بهتر می‌کند.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

    add(792,
        "Canvas Best Practices",
        "در این درس «Canvas Best Practices» را بررسی می‌کنیم. عنصر canvas بوم پیکسلی برای ترسیم گرافیک با جاوااسکریپت فراهم می‌کند.",
        ["Canvas Best Practices: canvas ابعاد و زمینهٔ رندر دارد و ترسیم از طریق Canvas API انجام می‌شود.", "Canvas Best Practices: مسیرها، متن، تصاویر، گرادیان، تبدیل‌ها و انیمیشن با متدهای 2D ساخته می‌شوند.", "کاربرد عملی: ساخت نمودار، بازی، ویرایشگر تصویر، نقاشی و انیمیشن."],
        "<!-- موضوع: Canvas Best Practices -->\n<canvas id=\"board\" width=\"320\" height=\"180\">مرورگر شما Canvas را پشتیبانی نمی‌کند.</canvas>\n<script>\n  const ctx = document.getElementById(\"board\").getContext(\"2d\");\n  ctx.fillStyle = \"#2563eb\";\n  ctx.fillRect(20, 20, 120, 80);\n  ctx.fillStyle = \"white\";\n  ctx.font = \"16px sans-serif\";\n  ctx.fillText(\"Canvas\", 45, 65);\n</script>",
        "نتیجه: بوم Canvas با جاوااسکریپت ترسیم شد.",
        "برای canvas متن جایگزین و محتوای fallback بگذارید و کارایی را با محدود کردن ترسیم مجدد مدیریت کنید.",
        "html");

})();
