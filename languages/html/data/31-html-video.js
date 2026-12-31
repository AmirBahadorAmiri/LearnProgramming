(function () {
    const add = htmlGroup("31. HTML Video");

    add(698,
        "Introduction to HTML Video",
        "در این درس «Introduction to HTML Video» را بررسی می‌کنیم. عنصر video ویدیو را با کنترل‌ها و ابعاد مشخص در صفحه نمایش می‌دهد.",
        ["Introduction to HTML Video: controls، poster، width/height، playsinline و preload تجربهٔ پخش را تنظیم می‌کنند.", "Introduction to HTML Video: MP4، WebM و Ogg گزینه‌های رایج فرمت ویدیو هستند.", "کاربرد عملی: ساخت صفحهٔ ویدیوی معرفی، آموزش، تبلیغات و گالری ویدیو."],
        "<!-- موضوع: Introduction to HTML Video -->\n<!-- موضوع: Introduction to HTML Video -->\n<video controls width=\"640\" height=\"360\" poster=\"cover.jpg\" playsinline>\n  <source src=\"clip.webm\" type=\"video/webm\">\n  <source src=\"clip.mp4\" type=\"video/mp4\">\n  مرورگر شما پخش ویدیو را پشتیبانی نمی‌کند.\n</video>",
        "نتیجه: ویدیو با ابعاد، کنترل‌ها و متن جایگزین مناسب نمایش داده شد.",
        "ابعاد ویدیو را مشخص کنید، poster مناسب بگذارید و برای دسترس‌پذیری caption فراهم کنید.",
        "html");

    add(699,
        "<video> Element",
        "در این درس «<video> Element» را بررسی می‌کنیم. عنصر video ویدیو را با کنترل‌ها و ابعاد مشخص در صفحه نمایش می‌دهد.",
        ["<video> Element: controls، poster، width/height، playsinline و preload تجربهٔ پخش را تنظیم می‌کنند.", "<video> Element: MP4، WebM و Ogg گزینه‌های رایج فرمت ویدیو هستند.", "کاربرد عملی: ساخت صفحهٔ ویدیوی معرفی، آموزش، تبلیغات و گالری ویدیو."],
        "<!-- موضوع: <video> Element -->\n<video controls width=\"480\" height=\"270\" poster=\"cover.jpg\"><source src=\"clip.mp4\" type=\"video/mp4\">مرورگر شما پخش ویدیو را پشتیبانی نمی‌کند.</video>",
        "نتیجه: عنصر video در یک مثال کاربردی نمایش داده شد.",
        "ابعاد ویدیو را مشخص کنید، poster مناسب بگذارید و برای دسترس‌پذیری caption فراهم کنید.",
        "html");

    add(700,
        "src Attribute",
        "در این درس «src Attribute» را بررسی می‌کنیم. عنصر video ویدیو را با کنترل‌ها و ابعاد مشخص در صفحه نمایش می‌دهد.",
        ["src Attribute: controls، poster، width/height، playsinline و preload تجربهٔ پخش را تنظیم می‌کنند.", "src Attribute: MP4، WebM و Ogg گزینه‌های رایج فرمت ویدیو هستند.", "کاربرد عملی: ساخت صفحهٔ ویدیوی معرفی، آموزش، تبلیغات و گالری ویدیو."],
        "<!-- موضوع: src Attribute -->\n<video controls width=\"480\" src=\"clip.mp4\"></video>",
        "نتیجه: صفت src منبع ویدیو را تعیین می‌کند.",
        "ابعاد ویدیو را مشخص کنید، poster مناسب بگذارید و برای دسترس‌پذیری caption فراهم کنید.",
        "html");

    add(701,
        "controls Attribute",
        "در این درس «controls Attribute» را بررسی می‌کنیم. عنصر video ویدیو را با کنترل‌ها و ابعاد مشخص در صفحه نمایش می‌دهد.",
        ["controls Attribute: controls، poster، width/height، playsinline و preload تجربهٔ پخش را تنظیم می‌کنند.", "controls Attribute: MP4، WebM و Ogg گزینه‌های رایج فرمت ویدیو هستند.", "کاربرد عملی: ساخت صفحهٔ ویدیوی معرفی، آموزش، تبلیغات و گالری ویدیو."],
        "<!-- موضوع: controls Attribute -->\n<video controls width=\"480\" src=\"clip.mp4\">پخش‌کنندهٔ ویدیو</video>",
        "نتیجه: کنترل‌های پخش برای کاربر نمایش داده می‌شوند.",
        "ابعاد ویدیو را مشخص کنید، poster مناسب بگذارید و برای دسترس‌پذیری caption فراهم کنید.",
        "html");

    add(702,
        "autoplay Attribute",
        "در این درس «autoplay Attribute» را بررسی می‌کنیم. عنصر video ویدیو را با کنترل‌ها و ابعاد مشخص در صفحه نمایش می‌دهد.",
        ["autoplay Attribute: controls، poster، width/height، playsinline و preload تجربهٔ پخش را تنظیم می‌کنند.", "autoplay Attribute: MP4، WebM و Ogg گزینه‌های رایج فرمت ویدیو هستند.", "کاربرد عملی: ساخت صفحهٔ ویدیوی معرفی، آموزش، تبلیغات و گالری ویدیو."],
        "<!-- موضوع: autoplay Attribute -->\n<video autoplay muted playsinline controls width=\"480\" src=\"hero.mp4\"></video>",
        "نتیجه: پخش خودکار با muted و playsinline مطابق سیاست مرورگر است.",
        "ابعاد ویدیو را مشخص کنید، poster مناسب بگذارید و برای دسترس‌پذیری caption فراهم کنید.",
        "html");

    add(703,
        "loop Attribute",
        "در این درس «loop Attribute» را بررسی می‌کنیم. عنصر video ویدیو را با کنترل‌ها و ابعاد مشخص در صفحه نمایش می‌دهد.",
        ["loop Attribute: controls، poster، width/height، playsinline و preload تجربهٔ پخش را تنظیم می‌کنند.", "loop Attribute: MP4، WebM و Ogg گزینه‌های رایج فرمت ویدیو هستند.", "کاربرد عملی: ساخت صفحهٔ ویدیوی معرفی، آموزش، تبلیغات و گالری ویدیو."],
        "<!-- موضوع: loop Attribute -->\n<!-- موضوع: loop Attribute -->\n<video controls width=\"640\" height=\"360\" poster=\"cover.jpg\" playsinline>\n  <source src=\"clip.webm\" type=\"video/webm\">\n  <source src=\"clip.mp4\" type=\"video/mp4\">\n  مرورگر شما پخش ویدیو را پشتیبانی نمی‌کند.\n</video>",
        "نتیجه: ویدیو با ابعاد، کنترل‌ها و متن جایگزین مناسب نمایش داده شد.",
        "ابعاد ویدیو را مشخص کنید، poster مناسب بگذارید و برای دسترس‌پذیری caption فراهم کنید.",
        "html");

    add(704,
        "muted Attribute",
        "در این درس «muted Attribute» را بررسی می‌کنیم. عنصر video ویدیو را با کنترل‌ها و ابعاد مشخص در صفحه نمایش می‌دهد.",
        ["muted Attribute: controls، poster، width/height، playsinline و preload تجربهٔ پخش را تنظیم می‌کنند.", "muted Attribute: MP4، WebM و Ogg گزینه‌های رایج فرمت ویدیو هستند.", "کاربرد عملی: ساخت صفحهٔ ویدیوی معرفی، آموزش، تبلیغات و گالری ویدیو."],
        "<!-- موضوع: muted Attribute -->\n<!-- موضوع: muted Attribute -->\n<video controls width=\"640\" height=\"360\" poster=\"cover.jpg\" playsinline>\n  <source src=\"clip.webm\" type=\"video/webm\">\n  <source src=\"clip.mp4\" type=\"video/mp4\">\n  مرورگر شما پخش ویدیو را پشتیبانی نمی‌کند.\n</video>",
        "نتیجه: ویدیو با ابعاد، کنترل‌ها و متن جایگزین مناسب نمایش داده شد.",
        "ابعاد ویدیو را مشخص کنید، poster مناسب بگذارید و برای دسترس‌پذیری caption فراهم کنید.",
        "html");

    add(705,
        "poster Attribute",
        "در این درس «poster Attribute» را بررسی می‌کنیم. عنصر video ویدیو را با کنترل‌ها و ابعاد مشخص در صفحه نمایش می‌دهد.",
        ["poster Attribute: controls، poster، width/height، playsinline و preload تجربهٔ پخش را تنظیم می‌کنند.", "poster Attribute: MP4، WebM و Ogg گزینه‌های رایج فرمت ویدیو هستند.", "کاربرد عملی: ساخت صفحهٔ ویدیوی معرفی، آموزش، تبلیغات و گالری ویدیو."],
        "<!-- موضوع: poster Attribute -->\n<video controls width=\"640\" height=\"360\" poster=\"cover.jpg\" src=\"clip.mp4\"></video>",
        "نتیجه: تصویر پوستر تا شروع پخش نمایش داده می‌شود.",
        "ابعاد ویدیو را مشخص کنید، poster مناسب بگذارید و برای دسترس‌پذیری caption فراهم کنید.",
        "html");

    add(706,
        "width and height Attributes",
        "در این درس «width and height Attributes» را بررسی می‌کنیم. عنصر video ویدیو را با کنترل‌ها و ابعاد مشخص در صفحه نمایش می‌دهد.",
        ["width and height Attributes: controls، poster، width/height، playsinline و preload تجربهٔ پخش را تنظیم می‌کنند.", "width and height Attributes: MP4، WebM و Ogg گزینه‌های رایج فرمت ویدیو هستند.", "کاربرد عملی: ساخت صفحهٔ ویدیوی معرفی، آموزش، تبلیغات و گالری ویدیو."],
        "<!-- موضوع: width and height Attributes -->\n<video controls width=\"640\" height=\"360\" src=\"clip.mp4\"></video>",
        "نتیجه: ابعاد ویدیو از قبل مشخص است و از پرش چیدمان جلوگیری می‌شود.",
        "ابعاد ویدیو را مشخص کنید، poster مناسب بگذارید و برای دسترس‌پذیری caption فراهم کنید.",
        "html");

    add(707,
        "playsinline Attribute",
        "در این درس «playsinline Attribute» را بررسی می‌کنیم. عنصر video ویدیو را با کنترل‌ها و ابعاد مشخص در صفحه نمایش می‌دهد.",
        ["playsinline Attribute: controls، poster، width/height، playsinline و preload تجربهٔ پخش را تنظیم می‌کنند.", "playsinline Attribute: MP4، WebM و Ogg گزینه‌های رایج فرمت ویدیو هستند.", "کاربرد عملی: ساخت صفحهٔ ویدیوی معرفی، آموزش، تبلیغات و گالری ویدیو."],
        "<!-- موضوع: playsinline Attribute -->\n<video controls playsinline width=\"480\" height=\"270\" src=\"clip.mp4\"></video>",
        "نتیجه: در iOS ویدیو درون صفحه و بدون تمام‌صفحه پخش می‌شود.",
        "ابعاد ویدیو را مشخص کنید، poster مناسب بگذارید و برای دسترس‌پذیری caption فراهم کنید.",
        "html");

    add(708,
        "preload Attribute",
        "در این درس «preload Attribute» را بررسی می‌کنیم. عنصر video ویدیو را با کنترل‌ها و ابعاد مشخص در صفحه نمایش می‌دهد.",
        ["preload Attribute: controls، poster، width/height، playsinline و preload تجربهٔ پخش را تنظیم می‌کنند.", "preload Attribute: MP4، WebM و Ogg گزینه‌های رایج فرمت ویدیو هستند.", "کاربرد عملی: ساخت صفحهٔ ویدیوی معرفی، آموزش، تبلیغات و گالری ویدیو."],
        "<!-- موضوع: preload Attribute -->\n<video controls preload=\"metadata\" poster=\"cover.jpg\" width=\"640\" height=\"360\" src=\"clip.mp4\"></video>",
        "نتیجه: بارگذاری اولیهٔ سبک با preload=metadata و پوستر انجام می‌شود.",
        "ابعاد ویدیو را مشخص کنید، poster مناسب بگذارید و برای دسترس‌پذیری caption فراهم کنید.",
        "html");

    add(709,
        "Video Sources",
        "در این درس «Video Sources» را بررسی می‌کنیم. عنصر video ویدیو را با کنترل‌ها و ابعاد مشخص در صفحه نمایش می‌دهد.",
        ["Video Sources: controls، poster، width/height، playsinline و preload تجربهٔ پخش را تنظیم می‌کنند.", "Video Sources: MP4، WebM و Ogg گزینه‌های رایج فرمت ویدیو هستند.", "کاربرد عملی: ساخت صفحهٔ ویدیوی معرفی، آموزش، تبلیغات و گالری ویدیو."],
        "<!-- موضوع: Video Sources -->\n<!-- موضوع: Video Sources -->\n<video controls width=\"640\" height=\"360\" poster=\"cover.jpg\" playsinline>\n  <source src=\"clip.webm\" type=\"video/webm\">\n  <source src=\"clip.mp4\" type=\"video/mp4\">\n  مرورگر شما پخش ویدیو را پشتیبانی نمی‌کند.\n</video>",
        "نتیجه: ویدیو با ابعاد، کنترل‌ها و متن جایگزین مناسب نمایش داده شد.",
        "ابعاد ویدیو را مشخص کنید، poster مناسب بگذارید و برای دسترس‌پذیری caption فراهم کنید.",
        "html");

    add(710,
        "Multiple Video Formats",
        "در این درس «Multiple Video Formats» را بررسی می‌کنیم. عنصر video ویدیو را با کنترل‌ها و ابعاد مشخص در صفحه نمایش می‌دهد.",
        ["Multiple Video Formats: controls، poster، width/height، playsinline و preload تجربهٔ پخش را تنظیم می‌کنند.", "Multiple Video Formats: MP4، WebM و Ogg گزینه‌های رایج فرمت ویدیو هستند.", "کاربرد عملی: ساخت صفحهٔ ویدیوی معرفی، آموزش، تبلیغات و گالری ویدیو."],
        "<!-- موضوع: Multiple Video Formats -->\n<video controls width=\"480\"><source src=\"clip.webm\" type=\"video/webm\"><source src=\"clip.mp4\" type=\"video/mp4\">مرورگر شما ویدیو را پشتیبانی نمی‌کند.</video>",
        "نتیجه: چند منبع و نوع MIME سازگاری مرورگرها را افزایش می‌دهد.",
        "ابعاد ویدیو را مشخص کنید، poster مناسب بگذارید و برای دسترس‌پذیری caption فراهم کنید.",
        "html");

    add(711,
        "MP4",
        "در این درس «MP4» را بررسی می‌کنیم. عنصر video ویدیو را با کنترل‌ها و ابعاد مشخص در صفحه نمایش می‌دهد.",
        ["MP4: controls، poster، width/height، playsinline و preload تجربهٔ پخش را تنظیم می‌کنند.", "MP4: MP4، WebM و Ogg گزینه‌های رایج فرمت ویدیو هستند.", "کاربرد عملی: ساخت صفحهٔ ویدیوی معرفی، آموزش، تبلیغات و گالری ویدیو."],
        "<!-- موضوع: MP4 -->\n<video controls width=\"480\"><source src=\"clip.mp4\" type=\"video/mp4\"></video>",
        "نتیجه: فرمت MP4 با کدک H.264 پرکاربردترین گزینه است.",
        "ابعاد ویدیو را مشخص کنید، poster مناسب بگذارید و برای دسترس‌پذیری caption فراهم کنید.",
        "html");

    add(712,
        "WebM",
        "در این درس «WebM» را بررسی می‌کنیم. عنصر video ویدیو را با کنترل‌ها و ابعاد مشخص در صفحه نمایش می‌دهد.",
        ["WebM: controls، poster، width/height، playsinline و preload تجربهٔ پخش را تنظیم می‌کنند.", "WebM: MP4، WebM و Ogg گزینه‌های رایج فرمت ویدیو هستند.", "کاربرد عملی: ساخت صفحهٔ ویدیوی معرفی، آموزش، تبلیغات و گالری ویدیو."],
        "<!-- موضوع: WebM -->\n<video controls width=\"480\"><source src=\"clip.webm\" type=\"video/webm\"></video>",
        "نتیجه: فرمت WebM حجم مناسب و پشتیبانی خوبی در مرورگرهای مدرن دارد.",
        "ابعاد ویدیو را مشخص کنید، poster مناسب بگذارید و برای دسترس‌پذیری caption فراهم کنید.",
        "html");

    add(713,
        "Ogg Video",
        "در این درس «Ogg Video» را بررسی می‌کنیم. عنصر video ویدیو را با کنترل‌ها و ابعاد مشخص در صفحه نمایش می‌دهد.",
        ["Ogg Video: controls، poster، width/height، playsinline و preload تجربهٔ پخش را تنظیم می‌کنند.", "Ogg Video: MP4، WebM و Ogg گزینه‌های رایج فرمت ویدیو هستند.", "کاربرد عملی: ساخت صفحهٔ ویدیوی معرفی، آموزش، تبلیغات و گالری ویدیو."],
        "<!-- موضوع: Ogg Video -->\n<video controls width=\"480\"><source src=\"clip.ogv\" type=\"video/ogg\"></video>",
        "نتیجه: فرمت Ogg Video به‌عنوان منبع جایگزین ارائه شد.",
        "ابعاد ویدیو را مشخص کنید، poster مناسب بگذارید و برای دسترس‌پذیری caption فراهم کنید.",
        "html");

    add(714,
        "Video MIME Types",
        "در این درس «Video MIME Types» را بررسی می‌کنیم. عنصر video ویدیو را با کنترل‌ها و ابعاد مشخص در صفحه نمایش می‌دهد.",
        ["Video MIME Types: controls، poster، width/height، playsinline و preload تجربهٔ پخش را تنظیم می‌کنند.", "Video MIME Types: MP4، WebM و Ogg گزینه‌های رایج فرمت ویدیو هستند.", "کاربرد عملی: ساخت صفحهٔ ویدیوی معرفی، آموزش، تبلیغات و گالری ویدیو."],
        "<!-- موضوع: Video MIME Types -->\n<video controls width=\"480\"><source src=\"clip.webm\" type=\"video/webm\"><source src=\"clip.mp4\" type=\"video/mp4\">مرورگر شما ویدیو را پشتیبانی نمی‌کند.</video>",
        "نتیجه: چند منبع و نوع MIME سازگاری مرورگرها را افزایش می‌دهد.",
        "ابعاد ویدیو را مشخص کنید، poster مناسب بگذارید و برای دسترس‌پذیری caption فراهم کنید.",
        "html");

    add(715,
        "Video Fallback Content",
        "در این درس «Video Fallback Content» را بررسی می‌کنیم. عنصر video ویدیو را با کنترل‌ها و ابعاد مشخص در صفحه نمایش می‌دهد.",
        ["Video Fallback Content: controls، poster، width/height، playsinline و preload تجربهٔ پخش را تنظیم می‌کنند.", "Video Fallback Content: MP4، WebM و Ogg گزینه‌های رایج فرمت ویدیو هستند.", "کاربرد عملی: ساخت صفحهٔ ویدیوی معرفی، آموزش، تبلیغات و گالری ویدیو."],
        "<!-- موضوع: Video Fallback Content -->\n<video controls width=\"480\"><source src=\"clip.mp4\" type=\"video/mp4\">مرورگر شما ویدیو را پشتیبانی نمی‌کند. <a href=\"clip.mp4\">دانلود</a></video>",
        "نتیجه: متن و پیوند جایگزین در صورت نبود پشتیبانی نمایش داده می‌شود.",
        "ابعاد ویدیو را مشخص کنید، poster مناسب بگذارید و برای دسترس‌پذیری caption فراهم کنید.",
        "html");

    add(716,
        "Responsive Video",
        "در این درس «Responsive Video» را بررسی می‌کنیم. عنصر video ویدیو را با کنترل‌ها و ابعاد مشخص در صفحه نمایش می‌دهد.",
        ["Responsive Video: controls، poster، width/height، playsinline و preload تجربهٔ پخش را تنظیم می‌کنند.", "Responsive Video: MP4، WebM و Ogg گزینه‌های رایج فرمت ویدیو هستند.", "کاربرد عملی: ساخت صفحهٔ ویدیوی معرفی، آموزش، تبلیغات و گالری ویدیو."],
        "<!-- موضوع: Responsive Video -->\n<video controls playsinline style=\"width:100%; height:auto; aspect-ratio:16 / 9;\" src=\"clip.mp4\"></video>",
        "نتیجه: ویدیو با عرض ظرف و نسبت ابعاد مناسب نمایش داده می‌شود.",
        "ابعاد ویدیو را مشخص کنید، poster مناسب بگذارید و برای دسترس‌پذیری caption فراهم کنید.",
        "html");

    add(717,
        "Video Aspect Ratios",
        "در این درس «Video Aspect Ratios» را بررسی می‌کنیم. عنصر video ویدیو را با کنترل‌ها و ابعاد مشخص در صفحه نمایش می‌دهد.",
        ["Video Aspect Ratios: controls، poster، width/height، playsinline و preload تجربهٔ پخش را تنظیم می‌کنند.", "Video Aspect Ratios: MP4، WebM و Ogg گزینه‌های رایج فرمت ویدیو هستند.", "کاربرد عملی: ساخت صفحهٔ ویدیوی معرفی، آموزش، تبلیغات و گالری ویدیو."],
        "<!-- موضوع: Video Aspect Ratios -->\n<video controls width=\"640\" height=\"360\" style=\"aspect-ratio:16 / 9\" src=\"clip.mp4\"></video>",
        "نتیجه: نسبت ابعاد ۱۶:۹ از پرش چیدمان جلوگیری می‌کند.",
        "ابعاد ویدیو را مشخص کنید، poster مناسب بگذارید و برای دسترس‌پذیری caption فراهم کنید.",
        "html");

    add(718,
        "Video Accessibility",
        "در این درس «Video Accessibility» را بررسی می‌کنیم. عنصر video ویدیو را با کنترل‌ها و ابعاد مشخص در صفحه نمایش می‌دهد.",
        ["Video Accessibility: controls، poster، width/height، playsinline و preload تجربهٔ پخش را تنظیم می‌کنند.", "Video Accessibility: MP4، WebM و Ogg گزینه‌های رایج فرمت ویدیو هستند.", "کاربرد عملی: ساخت صفحهٔ ویدیوی معرفی، آموزش، تبلیغات و گالری ویدیو."],
        "<!-- موضوع: Video Accessibility -->\n<video controls width=\"480\"><source src=\"lesson.mp4\" type=\"video/mp4\"><track kind=\"captions\" src=\"fa.vtt\" srclang=\"fa\" label=\"فارسی\" default></video>",
        "نتیجه: زیرنویس و متن جایگزین دسترس‌پذیری ویدیو را کامل می‌کند.",
        "ابعاد ویدیو را مشخص کنید، poster مناسب بگذارید و برای دسترس‌پذیری caption فراهم کنید.",
        "html");

    add(719,
        "Video Controls",
        "در این درس «Video Controls» را بررسی می‌کنیم. عنصر video ویدیو را با کنترل‌ها و ابعاد مشخص در صفحه نمایش می‌دهد.",
        ["Video Controls: controls، poster، width/height، playsinline و preload تجربهٔ پخش را تنظیم می‌کنند.", "Video Controls: MP4، WebM و Ogg گزینه‌های رایج فرمت ویدیو هستند.", "کاربرد عملی: ساخت صفحهٔ ویدیوی معرفی، آموزش، تبلیغات و گالری ویدیو."],
        "<!-- موضوع: Video Controls -->\n<video controls width=\"480\" src=\"clip.mp4\">پخش‌کنندهٔ ویدیو</video>",
        "نتیجه: کنترل‌های پخش برای کاربر نمایش داده می‌شوند.",
        "ابعاد ویدیو را مشخص کنید، poster مناسب بگذارید و برای دسترس‌پذیری caption فراهم کنید.",
        "html");

    add(720,
        "Video Autoplay Restrictions",
        "در این درس «Video Autoplay Restrictions» را بررسی می‌کنیم. عنصر video ویدیو را با کنترل‌ها و ابعاد مشخص در صفحه نمایش می‌دهد.",
        ["Video Autoplay Restrictions: controls، poster، width/height، playsinline و preload تجربهٔ پخش را تنظیم می‌کنند.", "Video Autoplay Restrictions: MP4، WebM و Ogg گزینه‌های رایج فرمت ویدیو هستند.", "کاربرد عملی: ساخت صفحهٔ ویدیوی معرفی، آموزش، تبلیغات و گالری ویدیو."],
        "<!-- موضوع: Video Autoplay Restrictions -->\n<video autoplay muted playsinline controls width=\"480\" src=\"hero.mp4\"></video>",
        "نتیجه: پخش خودکار با muted و playsinline مطابق سیاست مرورگر است.",
        "ابعاد ویدیو را مشخص کنید، poster مناسب بگذارید و برای دسترس‌پذیری caption فراهم کنید.",
        "html");

    add(721,
        "Video Performance",
        "در این درس «Video Performance» را بررسی می‌کنیم. عنصر video ویدیو را با کنترل‌ها و ابعاد مشخص در صفحه نمایش می‌دهد.",
        ["Video Performance: controls، poster، width/height، playsinline و preload تجربهٔ پخش را تنظیم می‌کنند.", "Video Performance: MP4، WebM و Ogg گزینه‌های رایج فرمت ویدیو هستند.", "کاربرد عملی: ساخت صفحهٔ ویدیوی معرفی، آموزش، تبلیغات و گالری ویدیو."],
        "<!-- موضوع: Video Performance -->\n<video controls preload=\"metadata\" poster=\"cover.jpg\" width=\"640\" height=\"360\" src=\"clip.mp4\"></video>",
        "نتیجه: بارگذاری اولیهٔ سبک با preload=metadata و پوستر انجام می‌شود.",
        "ابعاد ویدیو را مشخص کنید، poster مناسب بگذارید و برای دسترس‌پذیری caption فراهم کنید.",
        "html");

    add(722,
        "Video Best Practices",
        "در این درس «Video Best Practices» را بررسی می‌کنیم. عنصر video ویدیو را با کنترل‌ها و ابعاد مشخص در صفحه نمایش می‌دهد.",
        ["Video Best Practices: controls، poster، width/height، playsinline و preload تجربهٔ پخش را تنظیم می‌کنند.", "Video Best Practices: MP4، WebM و Ogg گزینه‌های رایج فرمت ویدیو هستند.", "کاربرد عملی: ساخت صفحهٔ ویدیوی معرفی، آموزش، تبلیغات و گالری ویدیو."],
        "<!-- موضوع: Video Best Practices -->\n<!-- موضوع: Video Best Practices -->\n<video controls width=\"640\" height=\"360\" poster=\"cover.jpg\" playsinline>\n  <source src=\"clip.webm\" type=\"video/webm\">\n  <source src=\"clip.mp4\" type=\"video/mp4\">\n  مرورگر شما پخش ویدیو را پشتیبانی نمی‌کند.\n</video>",
        "نتیجه: ویدیو با ابعاد، کنترل‌ها و متن جایگزین مناسب نمایش داده شد.",
        "ابعاد ویدیو را مشخص کنید، poster مناسب بگذارید و برای دسترس‌پذیری caption فراهم کنید.",
        "html");

})();
