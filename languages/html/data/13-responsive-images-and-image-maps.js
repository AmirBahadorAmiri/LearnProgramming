(function () {
    const add = htmlGroup("13. Responsive Images and Image Maps");

    add(297,
        "Responsive Images",
        "در این درس «Responsive Images» را بررسی می‌کنیم. تصاویر واکنش‌گرا و نقشه‌های تصویری تصاویر را با دستگاه و تعامل کاربر هماهنگ می‌کنند.",
        ["Responsive Images: picture، source، srcset و sizes بهترین تصویر را برای هر شرط انتخاب می‌کنند.", "Responsive Images: map و area نواحی قابل کلیک روی تصویر می‌سازند.", "کاربرد عملی: ارائهٔ تصویر بهینه در موبایل و دسکتاپ و ساخت نقشهٔ تعاملی."],
        "<img src=\"photo.jpg\" srcset=\"photo-480.jpg 480w, photo-960.jpg 960w\" sizes=\"(max-width: 600px) 100vw, 50vw\" alt=\"نمای کوهستان\">",
        "نتیجه: مرورگر تصویر متناسب با اندازهٔ صفحه انتخاب می‌کند.",
        "برای هر تصویر واکنش‌گرا fallback و alt مناسب فراهم کنید و نقشهٔ تصویری را با متن جایگزین کامل کنید.",
        "html");

    add(298,
        "Image Resolution",
        "در این درس «Image Resolution» را بررسی می‌کنیم. تصاویر واکنش‌گرا و نقشه‌های تصویری تصاویر را با دستگاه و تعامل کاربر هماهنگ می‌کنند.",
        ["Image Resolution: picture، source، srcset و sizes بهترین تصویر را برای هر شرط انتخاب می‌کنند.", "Image Resolution: map و area نواحی قابل کلیک روی تصویر می‌سازند.", "کاربرد عملی: ارائهٔ تصویر بهینه در موبایل و دسکتاپ و ساخت نقشهٔ تعاملی."],
        "<img src=\"photo-800.jpg\" srcset=\"photo-800.jpg 1x, photo-1600.jpg 2x\" alt=\"تصویر با کیفیت بالا\" width=\"400\" height=\"250\">",
        "نتیجه: دستگاه‌های Retina نسخهٔ ۲x را دریافت می‌کنند.",
        "برای هر تصویر واکنش‌گرا fallback و alt مناسب فراهم کنید و نقشهٔ تصویری را با متن جایگزین کامل کنید.",
        "html");

    add(299,
        "Image Art Direction",
        "در این درس «Image Art Direction» را بررسی می‌کنیم. تصاویر واکنش‌گرا و نقشه‌های تصویری تصاویر را با دستگاه و تعامل کاربر هماهنگ می‌کنند.",
        ["Image Art Direction: picture، source، srcset و sizes بهترین تصویر را برای هر شرط انتخاب می‌کنند.", "Image Art Direction: map و area نواحی قابل کلیک روی تصویر می‌سازند.", "کاربرد عملی: ارائهٔ تصویر بهینه در موبایل و دسکتاپ و ساخت نقشهٔ تعاملی."],
        "<picture>\n  <source media=\"(max-width: 600px)\" srcset=\"photo-crop.jpg\">\n  <img src=\"photo-wide.jpg\" alt=\"نمای کلی\" width=\"800\" height=\"450\">\n</picture>",
        "نتیجه: در نمایشگر کوچک نسخهٔ برش‌خورده و مناسب موبایل بارگذاری می‌شود.",
        "برای هر تصویر واکنش‌گرا fallback و alt مناسب فراهم کنید و نقشهٔ تصویری را با متن جایگزین کامل کنید.",
        "html");

    add(300,
        "<picture> Element",
        "در این درس «<picture> Element» را بررسی می‌کنیم. تصاویر واکنش‌گرا و نقشه‌های تصویری تصاویر را با دستگاه و تعامل کاربر هماهنگ می‌کنند.",
        ["<picture> Element: picture، source، srcset و sizes بهترین تصویر را برای هر شرط انتخاب می‌کنند.", "<picture> Element: map و area نواحی قابل کلیک روی تصویر می‌سازند.", "کاربرد عملی: ارائهٔ تصویر بهینه در موبایل و دسکتاپ و ساخت نقشهٔ تعاملی."],
        "<picture>\n  <source srcset=\"hero.avif\" type=\"image/avif\">\n  <source srcset=\"hero.webp\" type=\"image/webp\">\n  <img src=\"hero.jpg\" alt=\"قهرمان صفحه\" width=\"1200\" height=\"600\">\n</picture>",
        "نتیجه: picture بهترین فرمت پشتیبانی‌شده را انتخاب می‌کند.",
        "برای هر تصویر واکنش‌گرا fallback و alt مناسب فراهم کنید و نقشهٔ تصویری را با متن جایگزین کامل کنید.",
        "html");

    add(301,
        "<source> Element",
        "در این درس «<source> Element» را بررسی می‌کنیم. تصاویر واکنش‌گرا و نقشه‌های تصویری تصاویر را با دستگاه و تعامل کاربر هماهنگ می‌کنند.",
        ["<source> Element: picture، source، srcset و sizes بهترین تصویر را برای هر شرط انتخاب می‌کنند.", "<source> Element: map و area نواحی قابل کلیک روی تصویر می‌سازند.", "کاربرد عملی: ارائهٔ تصویر بهینه در موبایل و دسکتاپ و ساخت نقشهٔ تعاملی."],
        "<picture>\n  <source media=\"(min-width: 900px)\" srcset=\"large.jpg\">\n  <source media=\"(min-width: 480px)\" srcset=\"medium.jpg\">\n  <img src=\"small.jpg\" alt=\"تصویر واکنش‌گرا\">\n</picture>",
        "نتیجه: source بر اساس عرض صفحه منبع مناسب را پیشنهاد می‌دهد.",
        "برای هر تصویر واکنش‌گرا fallback و alt مناسب فراهم کنید و نقشهٔ تصویری را با متن جایگزین کامل کنید.",
        "html");

    add(302,
        "srcset Attribute",
        "در این درس «srcset Attribute» را بررسی می‌کنیم. تصاویر واکنش‌گرا و نقشه‌های تصویری تصاویر را با دستگاه و تعامل کاربر هماهنگ می‌کنند.",
        ["srcset Attribute: picture، source، srcset و sizes بهترین تصویر را برای هر شرط انتخاب می‌کنند.", "srcset Attribute: map و area نواحی قابل کلیک روی تصویر می‌سازند.", "کاربرد عملی: ارائهٔ تصویر بهینه در موبایل و دسکتاپ و ساخت نقشهٔ تعاملی."],
        "<img src=\"card.jpg\" srcset=\"card-320.jpg 320w, card-640.jpg 640w, card-1280.jpg 1280w\" sizes=\"(max-width: 640px) 100vw, 320px\" alt=\"کارت محصول\">",
        "نتیجه: srcset فهرست منابع با عرض مشخص را فراهم می‌کند.",
        "برای هر تصویر واکنش‌گرا fallback و alt مناسب فراهم کنید و نقشهٔ تصویری را با متن جایگزین کامل کنید.",
        "html");

    add(303,
        "sizes Attribute",
        "در این درس «sizes Attribute» را بررسی می‌کنیم. تصاویر واکنش‌گرا و نقشه‌های تصویری تصاویر را با دستگاه و تعامل کاربر هماهنگ می‌کنند.",
        ["sizes Attribute: picture، source، srcset و sizes بهترین تصویر را برای هر شرط انتخاب می‌کنند.", "sizes Attribute: map و area نواحی قابل کلیک روی تصویر می‌سازند.", "کاربرد عملی: ارائهٔ تصویر بهینه در موبایل و دسکتاپ و ساخت نقشهٔ تعاملی."],
        "<img src=\"hero.jpg\" srcset=\"hero-480.jpg 480w, hero-960.jpg 960w, hero-1440.jpg 1440w\" sizes=\"(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 600px\" alt=\"بنر\">",
        "نتیجه: sizes به مرورگر می‌گوید تصویر چقدر فضا اشغال می‌کند.",
        "برای هر تصویر واکنش‌گرا fallback و alt مناسب فراهم کنید و نقشهٔ تصویری را با متن جایگزین کامل کنید.",
        "html");

    add(304,
        "Responsive Image Selection",
        "در این درس «Responsive Image Selection» را بررسی می‌کنیم. تصاویر واکنش‌گرا و نقشه‌های تصویری تصاویر را با دستگاه و تعامل کاربر هماهنگ می‌کنند.",
        ["Responsive Image Selection: picture، source، srcset و sizes بهترین تصویر را برای هر شرط انتخاب می‌کنند.", "Responsive Image Selection: map و area نواحی قابل کلیک روی تصویر می‌سازند.", "کاربرد عملی: ارائهٔ تصویر بهینه در موبایل و دسکتاپ و ساخت نقشهٔ تعاملی."],
        "<figure>\n  <img src=\"small.jpg\" srcset=\"small.jpg 480w, large.jpg 1200w\" sizes=\"(max-width: 700px) 100vw, 700px\" alt=\"تصویر انتخاب‌شده\">\n  <figcaption>منبع مناسب بر اساس Viewport انتخاب می‌شود.</figcaption>\n</figure>",
        "نتیجه: مرورگر از میان منابع، مناسب‌ترین تصویر را برمی‌گزیند.",
        "برای هر تصویر واکنش‌گرا fallback و alt مناسب فراهم کنید و نقشهٔ تصویری را با متن جایگزین کامل کنید.",
        "html");

    add(305,
        "Device Pixel Ratio",
        "در این درس «Device Pixel Ratio» را بررسی می‌کنیم. تصاویر واکنش‌گرا و نقشه‌های تصویری تصاویر را با دستگاه و تعامل کاربر هماهنگ می‌کنند.",
        ["Device Pixel Ratio: picture، source، srcset و sizes بهترین تصویر را برای هر شرط انتخاب می‌کنند.", "Device Pixel Ratio: map و area نواحی قابل کلیک روی تصویر می‌سازند.", "کاربرد عملی: ارائهٔ تصویر بهینه در موبایل و دسکتاپ و ساخت نقشهٔ تعاملی."],
        "<img src=\"icon-32.png\" srcset=\"icon-32.png 1x, icon-64.png 2x, icon-96.png 3x\" alt=\"آیکون\" width=\"32\" height=\"32\">",
        "نتیجه: در نمایشگرهای با چگالی بالاتر، تصویر دقیق‌تری بارگذاری می‌شود.",
        "برای هر تصویر واکنش‌گرا fallback و alt مناسب فراهم کنید و نقشهٔ تصویری را با متن جایگزین کامل کنید.",
        "html");

    add(306,
        "Image Format Selection",
        "در این درس «Image Format Selection» را بررسی می‌کنیم. تصاویر واکنش‌گرا و نقشه‌های تصویری تصاویر را با دستگاه و تعامل کاربر هماهنگ می‌کنند.",
        ["Image Format Selection: picture، source، srcset و sizes بهترین تصویر را برای هر شرط انتخاب می‌کنند.", "Image Format Selection: map و area نواحی قابل کلیک روی تصویر می‌سازند.", "کاربرد عملی: ارائهٔ تصویر بهینه در موبایل و دسکتاپ و ساخت نقشهٔ تعاملی."],
        "<picture>\n  <source srcset=\"photo.avif\" type=\"image/avif\">\n  <source srcset=\"photo.webp\" type=\"image/webp\">\n  <img src=\"photo.jpg\" alt=\"عکس نمونه\" width=\"640\" height=\"420\">\n</picture>",
        "نتیجه: مرورگر اول AVIF، سپس WebP و در نهایت JPEG را امتحان می‌کند.",
        "برای هر تصویر واکنش‌گرا fallback و alt مناسب فراهم کنید و نقشهٔ تصویری را با متن جایگزین کامل کنید.",
        "html");

    add(307,
        "Responsive Image Fallbacks",
        "در این درس «Responsive Image Fallbacks» را بررسی می‌کنیم. تصاویر واکنش‌گرا و نقشه‌های تصویری تصاویر را با دستگاه و تعامل کاربر هماهنگ می‌کنند.",
        ["Responsive Image Fallbacks: picture، source، srcset و sizes بهترین تصویر را برای هر شرط انتخاب می‌کنند.", "Responsive Image Fallbacks: map و area نواحی قابل کلیک روی تصویر می‌سازند.", "کاربرد عملی: ارائهٔ تصویر بهینه در موبایل و دسکتاپ و ساخت نقشهٔ تعاملی."],
        "<picture>\n  <source srcset=\"banner.webp\" type=\"image/webp\">\n  <img src=\"banner.jpg\" alt=\"بنر\" width=\"800\" height=\"300\">\n</picture>",
        "نتیجه: اگر WebP پشتیبانی نشود، تصویر JPEG نمایش داده می‌شود.",
        "برای هر تصویر واکنش‌گرا fallback و alt مناسب فراهم کنید و نقشهٔ تصویری را با متن جایگزین کامل کنید.",
        "html");

    add(308,
        "Image MIME Types",
        "در این درس «Image MIME Types» را بررسی می‌کنیم. تصاویر واکنش‌گرا و نقشه‌های تصویری تصاویر را با دستگاه و تعامل کاربر هماهنگ می‌کنند.",
        ["Image MIME Types: picture، source، srcset و sizes بهترین تصویر را برای هر شرط انتخاب می‌کنند.", "Image MIME Types: map و area نواحی قابل کلیک روی تصویر می‌سازند.", "کاربرد عملی: ارائهٔ تصویر بهینه در موبایل و دسکتاپ و ساخت نقشهٔ تعاملی."],
        "<picture>\n  <source srcset=\"photo.webp\" type=\"image/webp\">\n  <source srcset=\"photo.png\" type=\"image/png\">\n  <img src=\"photo.jpg\" alt=\"نمونهٔ MIME\" width=\"480\" height=\"320\">\n</picture>",
        "نتیجه: نوع MIME هر منبع با type مشخص شده است.",
        "برای هر تصویر واکنش‌گرا fallback و alt مناسب فراهم کنید و نقشهٔ تصویری را با متن جایگزین کامل کنید.",
        "html");

    add(309,
        "<map> Element",
        "در این درس «<map> Element» را بررسی می‌کنیم. تصاویر واکنش‌گرا و نقشه‌های تصویری تصاویر را با دستگاه و تعامل کاربر هماهنگ می‌کنند.",
        ["<map> Element: picture، source، srcset و sizes بهترین تصویر را برای هر شرط انتخاب می‌کنند.", "<map> Element: map و area نواحی قابل کلیک روی تصویر می‌سازند.", "کاربرد عملی: ارائهٔ تصویر بهینه در موبایل و دسکتاپ و ساخت نقشهٔ تعاملی."],
        "<img src=\"office-map.png\" alt=\"نقشهٔ دفتر\" usemap=\"#floor\">\n<map name=\"floor\">\n  <area shape=\"rect\" coords=\"10,10,120,80\" href=\"#meeting\" alt=\"اتاق جلسات\">\n</map>",
        "نتیجه: map نواحی قابل کلیک روی تصویر را تعریف می‌کند.",
        "برای هر تصویر واکنش‌گرا fallback و alt مناسب فراهم کنید و نقشهٔ تصویری را با متن جایگزین کامل کنید.",
        "html");

    add(310,
        "Image Maps",
        "در این درس «Image Maps» را بررسی می‌کنیم. تصاویر واکنش‌گرا و نقشه‌های تصویری تصاویر را با دستگاه و تعامل کاربر هماهنگ می‌کنند.",
        ["Image Maps: picture، source، srcset و sizes بهترین تصویر را برای هر شرط انتخاب می‌کنند.", "Image Maps: map و area نواحی قابل کلیک روی تصویر می‌سازند.", "کاربرد عملی: ارائهٔ تصویر بهینه در موبایل و دسکتاپ و ساخت نقشهٔ تعاملی."],
        "<img src=\"world.png\" alt=\"نقشهٔ جهان\" usemap=\"#world-map\" width=\"600\" height=\"300\">\n<map name=\"world-map\">\n  <area shape=\"circle\" coords=\"280,120,40\" href=\"#asia\" alt=\"آسیا\">\n</map>",
        "نتیجه: ناحیهٔ دایره‌ای روی قارهٔ آسیا قابل کلیک است.",
        "برای هر تصویر واکنش‌گرا fallback و alt مناسب فراهم کنید و نقشهٔ تصویری را با متن جایگزین کامل کنید.",
        "html");

    add(311,
        "<area> Element",
        "در این درس «<area> Element» را بررسی می‌کنیم. تصاویر واکنش‌گرا و نقشه‌های تصویری تصاویر را با دستگاه و تعامل کاربر هماهنگ می‌کنند.",
        ["<area> Element: picture، source، srcset و sizes بهترین تصویر را برای هر شرط انتخاب می‌کنند.", "<area> Element: map و area نواحی قابل کلیک روی تصویر می‌سازند.", "کاربرد عملی: ارائهٔ تصویر بهینه در موبایل و دسکتاپ و ساخت نقشهٔ تعاملی."],
        "<map name=\"buttons\">\n  <area shape=\"rect\" coords=\"0,0,100,50\" href=\"/home\" alt=\"خانه\">\n  <area shape=\"rect\" coords=\"110,0,220,50\" href=\"/about\" alt=\"درباره\">\n</map>\n<img src=\"nav.png\" alt=\"منوی تصویری\" usemap=\"#buttons\">",
        "نتیجه: هر area یک ناحیهٔ قابل کلیک با پیوند و متن جایگزین است.",
        "برای هر تصویر واکنش‌گرا fallback و alt مناسب فراهم کنید و نقشهٔ تصویری را با متن جایگزین کامل کنید.",
        "html");

    add(312,
        "Shape Attribute",
        "در این درس «Shape Attribute» را بررسی می‌کنیم. تصاویر واکنش‌گرا و نقشه‌های تصویری تصاویر را با دستگاه و تعامل کاربر هماهنگ می‌کنند.",
        ["Shape Attribute: picture، source، srcset و sizes بهترین تصویر را برای هر شرط انتخاب می‌کنند.", "Shape Attribute: map و area نواحی قابل کلیک روی تصویر می‌سازند.", "کاربرد عملی: ارائهٔ تصویر بهینه در موبایل و دسکتاپ و ساخت نقشهٔ تعاملی."],
        "<map name=\"shapes\">\n  <area shape=\"rect\" coords=\"0,0,100,80\" href=\"#rect\" alt=\"مستطیل\">\n  <area shape=\"circle\" coords=\"180,40,40\" href=\"#circle\" alt=\"دایره\">\n  <area shape=\"poly\" coords=\"260,0,340,80,250,80\" href=\"#poly\" alt=\"مثلث\">\n</map>\n<img src=\"shapes.png\" alt=\"سه شکل\" usemap=\"#shapes\">",
        "نتیجه: سه نوع ناحیهٔ مستطیلی، دایره‌ای و چندضلعی تعریف شده است.",
        "برای هر تصویر واکنش‌گرا fallback و alt مناسب فراهم کنید و نقشهٔ تصویری را با متن جایگزین کامل کنید.",
        "html");

    add(313,
        "coords Attribute",
        "در این درس «coords Attribute» را بررسی می‌کنیم. تصاویر واکنش‌گرا و نقشه‌های تصویری تصاویر را با دستگاه و تعامل کاربر هماهنگ می‌کنند.",
        ["coords Attribute: picture، source، srcset و sizes بهترین تصویر را برای هر شرط انتخاب می‌کنند.", "coords Attribute: map و area نواحی قابل کلیک روی تصویر می‌سازند.", "کاربرد عملی: ارائهٔ تصویر بهینه در موبایل و دسکتاپ و ساخت نقشهٔ تعاملی."],
        "<map name=\"coords-demo\">\n  <area shape=\"rect\" coords=\"20,20,120,80\" href=\"#box\" alt=\"کادر نمونه\">\n</map>\n<img src=\"grid.png\" alt=\"شبکه\" width=\"200\" height=\"120\" usemap=\"#coords-demo\">",
        "نتیجه: مختصات ناحیهٔ کلیک‌شونده مشخص شده است.",
        "برای هر تصویر واکنش‌گرا fallback و alt مناسب فراهم کنید و نقشهٔ تصویری را با متن جایگزین کامل کنید.",
        "html");

    add(314,
        "usemap Attribute",
        "در این درس «usemap Attribute» را بررسی می‌کنیم. تصاویر واکنش‌گرا و نقشه‌های تصویری تصاویر را با دستگاه و تعامل کاربر هماهنگ می‌کنند.",
        ["usemap Attribute: picture، source، srcset و sizes بهترین تصویر را برای هر شرط انتخاب می‌کنند.", "usemap Attribute: map و area نواحی قابل کلیک روی تصویر می‌سازند.", "کاربرد عملی: ارائهٔ تصویر بهینه در موبایل و دسکتاپ و ساخت نقشهٔ تعاملی."],
        "<img src=\"diagram.png\" alt=\"نمودار قطعات\" usemap=\"#parts\">\n<map name=\"parts\">\n  <area shape=\"rect\" coords=\"10,10,90,70\" href=\"#cpu\" alt=\"پردازنده\">\n</map>",
        "نتیجه: صفت usemap تصویر را به نقشهٔ parts متصل می‌کند.",
        "برای هر تصویر واکنش‌گرا fallback و alt مناسب فراهم کنید و نقشهٔ تصویری را با متن جایگزین کامل کنید.",
        "html");

    add(315,
        "ismap Attribute",
        "در این درس «ismap Attribute» را بررسی می‌کنیم. تصاویر واکنش‌گرا و نقشه‌های تصویری تصاویر را با دستگاه و تعامل کاربر هماهنگ می‌کنند.",
        ["ismap Attribute: picture، source، srcset و sizes بهترین تصویر را برای هر شرط انتخاب می‌کنند.", "ismap Attribute: map و area نواحی قابل کلیک روی تصویر می‌سازند.", "کاربرد عملی: ارائهٔ تصویر بهینه در موبایل و دسکتاپ و ساخت نقشهٔ تعاملی."],
        "<a href=\"/clicked\">\n  <img src=\"coordinates.png\" alt=\"تصویر با ارسال مختصات\" ismap width=\"300\" height=\"180\">\n</a>",
        "نتیجه: کلیک روی تصویر مختصات را به سرور ارسال می‌کند؛ استفاده از image map معمولاً بهتر است.",
        "برای هر تصویر واکنش‌گرا fallback و alt مناسب فراهم کنید و نقشهٔ تصویری را با متن جایگزین کامل کنید.",
        "html");

    add(316,
        "Clickable Image Areas",
        "در این درس «Clickable Image Areas» را بررسی می‌کنیم. تصاویر واکنش‌گرا و نقشه‌های تصویری تصاویر را با دستگاه و تعامل کاربر هماهنگ می‌کنند.",
        ["Clickable Image Areas: picture، source، srcset و sizes بهترین تصویر را برای هر شرط انتخاب می‌کنند.", "Clickable Image Areas: map و area نواحی قابل کلیک روی تصویر می‌سازند.", "کاربرد عملی: ارائهٔ تصویر بهینه در موبایل و دسکتاپ و ساخت نقشهٔ تعاملی."],
        "<img src=\"menu.png\" alt=\"منو\" usemap=\"#menu-map\" width=\"360\" height=\"80\">\n<map name=\"menu-map\">\n  <area shape=\"rect\" coords=\"0,0,120,80\" href=\"/home\" alt=\"خانه\">\n  <area shape=\"rect\" coords=\"120,0,240,80\" href=\"/products\" alt=\"محصولات\">\n  <area shape=\"rect\" coords=\"240,0,360,80\" href=\"/contact\" alt=\"تماس\">\n</map>",
        "نتیجه: سه ناحیهٔ تصویر به سه صفحهٔ مختلف پیوند دارند.",
        "برای هر تصویر واکنش‌گرا fallback و alt مناسب فراهم کنید و نقشهٔ تصویری را با متن جایگزین کامل کنید.",
        "html");

    add(317,
        "Accessible Image Maps",
        "در این درس «Accessible Image Maps» را بررسی می‌کنیم. تصاویر واکنش‌گرا و نقشه‌های تصویری تصاویر را با دستگاه و تعامل کاربر هماهنگ می‌کنند.",
        ["Accessible Image Maps: picture، source، srcset و sizes بهترین تصویر را برای هر شرط انتخاب می‌کنند.", "Accessible Image Maps: map و area نواحی قابل کلیک روی تصویر می‌سازند.", "کاربرد عملی: ارائهٔ تصویر بهینه در موبایل و دسکتاپ و ساخت نقشهٔ تعاملی."],
        "<img src=\"seats.png\" alt=\"سئانس‌های سینما\" usemap=\"#seats\" width=\"400\" height=\"200\">\n<map name=\"seats\">\n  <area shape=\"circle\" coords=\"80,100,28\" href=\"#seat-a1\" alt=\"صندلی A1، ردیف اول\">\n  <area shape=\"circle\" coords=\"150,100,28\" href=\"#seat-a2\" alt=\"صندلی A2، ردیف اول\">\n</map>",
        "نتیجه: هر ناحیه alt توصیفی دارد و تصویر اصلی نیز متن جایگزین کلی دارد.",
        "برای هر تصویر واکنش‌گرا fallback و alt مناسب فراهم کنید و نقشهٔ تصویری را با متن جایگزین کامل کنید.",
        "html");

    add(318,
        "Image Map Best Practices",
        "در این درس «Image Map Best Practices» را بررسی می‌کنیم. تصاویر واکنش‌گرا و نقشه‌های تصویری تصاویر را با دستگاه و تعامل کاربر هماهنگ می‌کنند.",
        ["Image Map Best Practices: picture، source، srcset و sizes بهترین تصویر را برای هر شرط انتخاب می‌کنند.", "Image Map Best Practices: map و area نواحی قابل کلیک روی تصویر می‌سازند.", "کاربرد عملی: ارائهٔ تصویر بهینه در موبایل و دسکتاپ و ساخت نقشهٔ تعاملی."],
        "<figure>\n  <img src=\"campus.png\" alt=\"نقشهٔ پردیس\" usemap=\"#campus\" width=\"600\" height=\"380\">\n  <figcaption>روی ساختمان‌ها برای دیدن جزئیات کلیک کنید.</figcaption>\n</figure>\n<map name=\"campus\">\n  <area shape=\"rect\" coords=\"40,80,180,220\" href=\"#library\" alt=\"کتابخانه\">\n</map>",
        "نتیجه: نقشهٔ تصویری با عنوان، توضیح و متن جایگزین کامل ارائه شده است.",
        "برای هر تصویر واکنش‌گرا fallback و alt مناسب فراهم کنید و نقشهٔ تصویری را با متن جایگزین کامل کنید.",
        "html");

})();
