(function () {
    const add = cssGroup("37. CSS Transforms");

    add(996,
        "Introduction to CSS Transforms",
        "در این درس «Introduction to CSS Transforms» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["Introduction to CSS Transforms: توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "Introduction to CSS Transforms: تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        "/* Introduction to CSS Transforms */\n.scene {\n  perspective: 800px;\n}\n.card {\n  transform: rotateY(25deg) translateZ(20px);\n  transform-style: preserve-3d;\n  backface-visibility: hidden;\n}",
        "نتیجه: Introduction to CSS Transforms با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(997,
        "transform Property",
        "در این درس «transform Property» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["transform Property: توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "transform Property: تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        "/* transform Property */\n.scene {\n  perspective: 800px;\n}\n.card {\n  transform: rotateY(25deg) translateZ(20px);\n  transform-style: preserve-3d;\n  backface-visibility: hidden;\n}",
        "نتیجه: transform Property با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(998,
        "2D Transforms",
        "در این درس «2D Transforms» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["2D Transforms: توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "2D Transforms: تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".card {\n  transform: translateX(12px) rotate(4deg);\n}",
        "نتیجه: 2D Transforms در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(999,
        "translate()",
        "در این درس «translate()» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["translate(): توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "translate(): تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".card { transform: translate(24px, -8px); }",
        "نتیجه: تابع translate() در CSS مقدار محاسبه‌شده تولید می‌کند.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1000,
        "translateX()",
        "در این درس «translateX()» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["translateX(): توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "translateX(): تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".card { transform: translateX(40px); }",
        "نتیجه: تابع translateX() در CSS مقدار محاسبه‌شده تولید می‌کند.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1001,
        "translateY()",
        "در این درس «translateY()» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["translateY(): توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "translateY(): تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".card { transform: translateY(-16px); }",
        "نتیجه: تابع translateY() در CSS مقدار محاسبه‌شده تولید می‌کند.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1002,
        "rotate()",
        "در این درس «rotate()» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["rotate(): توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "rotate(): تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".card { transform: rotate(12deg); }",
        "نتیجه: تابع rotate() در CSS مقدار محاسبه‌شده تولید می‌کند.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1003,
        "scale()",
        "در این درس «scale()» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["scale(): توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "scale(): تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".card { transform: scale(1.08); }",
        "نتیجه: تابع scale() در CSS مقدار محاسبه‌شده تولید می‌کند.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1004,
        "scaleX()",
        "در این درس «scaleX()» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["scaleX(): توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "scaleX(): تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".card { transform: scaleX(1.2); }",
        "نتیجه: تابع scaleX() در CSS مقدار محاسبه‌شده تولید می‌کند.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1005,
        "scaleY()",
        "در این درس «scaleY()» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["scaleY(): توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "scaleY(): تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".card { transform: scaleY(0.9); }",
        "نتیجه: تابع scaleY() در CSS مقدار محاسبه‌شده تولید می‌کند.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1006,
        "skew()",
        "در این درس «skew()» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["skew(): توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "skew(): تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".card { transform: skew(8deg, 4deg); }",
        "نتیجه: تابع skew() در CSS مقدار محاسبه‌شده تولید می‌کند.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1007,
        "skewX()",
        "در این درس «skewX()» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["skewX(): توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "skewX(): تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".card { transform: skewX(10deg); }",
        "نتیجه: تابع skewX() در CSS مقدار محاسبه‌شده تولید می‌کند.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1008,
        "skewY()",
        "در این درس «skewY()» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["skewY(): توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "skewY(): تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".card { transform: skewY(-6deg); }",
        "نتیجه: تابع skewY() در CSS مقدار محاسبه‌شده تولید می‌کند.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1009,
        "matrix()",
        "در این درس «matrix()» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["matrix(): توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "matrix(): تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".card { transform: matrix(1, 0.2, -0.2, 1, 20, 10); }",
        "نتیجه: تابع matrix() در CSS مقدار محاسبه‌شده تولید می‌کند.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1010,
        "Transform Origin",
        "در این درس «Transform Origin» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["Transform Origin: توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "Transform Origin: تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".card {\n  transform-origin: top left;\n  transform: rotate(8deg);\n}",
        "نتیجه: Transform Origin در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1011,
        "transform-origin",
        "در این درس «transform-origin» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["transform-origin: توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "transform-origin: تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".box {\n  transform-origin: center center;\n}",
        "نتیجه: ویژگی transform-origin روی عنصر نمونه اعمال می‌شود.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1012,
        "Transform Box",
        "در این درس «Transform Box» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["Transform Box: توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "Transform Box: تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        "/* Transform Box */\n.scene {\n  perspective: 800px;\n}\n.card {\n  transform: rotateY(25deg) translateZ(20px);\n  transform-style: preserve-3d;\n  backface-visibility: hidden;\n}",
        "نتیجه: Transform Box با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1013,
        "Multiple Transforms",
        "در این درس «Multiple Transforms» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["Multiple Transforms: توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "Multiple Transforms: تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".card {\n  transform: translate(10px, 4px) rotate(3deg) scale(1.04);\n}",
        "نتیجه: Multiple Transforms در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1014,
        "3D Transforms",
        "در این درس «3D Transforms» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["3D Transforms: توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "3D Transforms: تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".card {\n  transform: perspective(800px) rotateY(25deg) translateZ(20px);\n}",
        "نتیجه: 3D Transforms در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1015,
        "translateZ()",
        "در این درس «translateZ()» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["translateZ(): توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "translateZ(): تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".scene { transform: perspective(600px) translateZ(80px); }",
        "نتیجه: تابع translateZ() در CSS مقدار محاسبه‌شده تولید می‌کند.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1016,
        "rotateX()",
        "در این درس «rotateX()» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["rotateX(): توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "rotateX(): تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".card { transform: perspective(600px) rotateX(35deg); }",
        "نتیجه: تابع rotateX() در CSS مقدار محاسبه‌شده تولید می‌کند.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1017,
        "rotateY()",
        "در این درس «rotateY()» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["rotateY(): توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "rotateY(): تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".card { transform: perspective(600px) rotateY(35deg); }",
        "نتیجه: تابع rotateY() در CSS مقدار محاسبه‌شده تولید می‌کند.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1018,
        "rotateZ()",
        "در این درس «rotateZ()» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["rotateZ(): توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "rotateZ(): تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".card { transform: rotateZ(30deg); }",
        "نتیجه: تابع rotateZ() در CSS مقدار محاسبه‌شده تولید می‌کند.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1019,
        "scaleZ()",
        "در این درس «scaleZ()» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["scaleZ(): توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "scaleZ(): تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".scene { transform: perspective(600px) scaleZ(1.5); }",
        "نتیجه: تابع scaleZ() در CSS مقدار محاسبه‌شده تولید می‌کند.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1020,
        "perspective()",
        "در این درس «perspective()» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["perspective(): توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "perspective(): تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".scene { transform: perspective(800px) rotateY(20deg); }",
        "نتیجه: تابع perspective() در CSS مقدار محاسبه‌شده تولید می‌کند.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1021,
        "perspective Property",
        "در این درس «perspective Property» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["perspective Property: توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "perspective Property: تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        "/* perspective Property */\n.scene {\n  perspective: 800px;\n}\n.card {\n  transform: rotateY(25deg) translateZ(20px);\n  transform-style: preserve-3d;\n  backface-visibility: hidden;\n}",
        "نتیجه: perspective Property با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1022,
        "transform-style",
        "در این درس «transform-style» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["transform-style: توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "transform-style: تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".box {\n  transform-style: preserve-3d;\n}",
        "نتیجه: ویژگی transform-style روی عنصر نمونه اعمال می‌شود.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1023,
        "preserve-3d",
        "در این درس «preserve-3d» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["preserve-3d: توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "preserve-3d: تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".scene {\n  perspective: 800px;\n}\n.card {\n  transform-style: preserve-3d;\n}",
        "نتیجه: preserve-3d در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1024,
        "backface-visibility",
        "در این درس «backface-visibility» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["backface-visibility: توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "backface-visibility: تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".box {\n  backface-visibility: hidden;\n}",
        "نتیجه: ویژگی backface-visibility روی عنصر نمونه اعمال می‌شود.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1025,
        "3D Card Flip",
        "در این درس «3D Card Flip» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["3D Card Flip: توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "3D Card Flip: تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        "/* 3D Card Flip */\n.scene {\n  perspective: 800px;\n}\n.card {\n  transform: rotateY(25deg) translateZ(20px);\n  transform-style: preserve-3d;\n  backface-visibility: hidden;\n}",
        "نتیجه: 3D Card Flip با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1026,
        "3D Cube",
        "در این درس «3D Cube» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["3D Cube: توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "3D Cube: تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        "/* 3D Cube */\n.scene {\n  perspective: 800px;\n}\n.card {\n  transform: rotateY(25deg) translateZ(20px);\n  transform-style: preserve-3d;\n  backface-visibility: hidden;\n}",
        "نتیجه: 3D Cube با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1027,
        "3D Carousel",
        "در این درس «3D Carousel» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["3D Carousel: توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "3D Carousel: تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        "/* 3D Carousel */\n.scene {\n  perspective: 800px;\n}\n.card {\n  transform: rotateY(25deg) translateZ(20px);\n  transform-style: preserve-3d;\n  backface-visibility: hidden;\n}",
        "نتیجه: 3D Carousel با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1028,
        "Transform Composition",
        "در این درس «Transform Composition» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["Transform Composition: توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "Transform Composition: تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        ".card {\n  transform: translateX(20px) rotate(10deg);\n}",
        "نتیجه: Transform Composition در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

    add(1029,
        "Transform Best Practices",
        "در این درس «Transform Best Practices» را بررسی می‌کنیم. Transformها عناصر را بدون تغییر در جریان سند جابه‌جا، چرخانده، مقیاس‌بندی یا کج می‌کنند.",
        ["Transform Best Practices: توابع دوبعدی مانند translate()، rotate()، scale() و skew() و تابع matrix() تبدیل‌های پایه را انجام می‌دهند.", "Transform Best Practices: تبدیل‌های سه‌بعدی با perspective، rotateX/Y/Z، translateZ و transform-style: preserve-3d صحنه‌های سه‌بعدی می‌سازند.", "کاربرد عملی: برای انیمیشن‌های هاور، چرخش کارت، منوهای کشویی، افکت‌های سه‌بعدی و بهینه‌سازی حرکت از transform استفاده کنید."],
        "/* Transform Best Practices */\n.scene {\n  perspective: 800px;\n}\n.card {\n  transform: rotateY(25deg) translateZ(20px);\n  transform-style: preserve-3d;\n  backface-visibility: hidden;\n}",
        "نتیجه: Transform Best Practices با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ترتیب توابع transform بر نتیجه اثر دارد و transform معمولاً نسبت به تغییر width/height کارایی بهتری در انیمیشن دارد.",
        "css");

})();
