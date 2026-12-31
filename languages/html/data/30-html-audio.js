(function () {
    const add = htmlGroup("30. HTML Audio");

    add(680,
        "Introduction to HTML Audio",
        "در این درس «Introduction to HTML Audio» را بررسی می‌کنیم. عنصر audio پخش صدا را در صفحه ممکن می‌کند.",
        ["Introduction to HTML Audio: src، controls، autoplay، loop، muted و preload رفتار پخش را تعیین می‌کنند.", "Introduction to HTML Audio: source برای چند فرمت و fallback برای مرورگرهای قدیمی استفاده می‌شود.", "کاربرد عملی: پخش موسیقی، پادکست، فایل آموزشی و پیام صوتی."],
        "<!-- موضوع: Introduction to HTML Audio -->\n<!-- موضوع: Introduction to HTML Audio -->\n<audio controls preload=\"metadata\">\n  <source src=\"sample.mp3\" type=\"audio/mpeg\">\n  <source src=\"sample.ogg\" type=\"audio/ogg\">\n  مرورگر شما پخش صدا را پشتیبانی نمی‌کند.\n</audio>",
        "نتیجه: پخش‌کنندهٔ صدا با کنترل‌ها و منبع جایگزین در صفحه قرار گرفت.",
        "پخش خودکار را فقط در صورت نیاز و با muted استفاده کنید و همیشه منبع جایگزین بدهید.",
        "html");

    add(681,
        "<audio> Element",
        "در این درس «<audio> Element» را بررسی می‌کنیم. عنصر audio پخش صدا را در صفحه ممکن می‌کند.",
        ["<audio> Element: src، controls، autoplay، loop، muted و preload رفتار پخش را تعیین می‌کنند.", "<audio> Element: source برای چند فرمت و fallback برای مرورگرهای قدیمی استفاده می‌شود.", "کاربرد عملی: پخش موسیقی، پادکست، فایل آموزشی و پیام صوتی."],
        "<!-- موضوع: <audio> Element -->\n<audio controls preload=\"metadata\"><source src=\"sample.mp3\" type=\"audio/mpeg\">مرورگر شما پخش صدا را پشتیبانی نمی‌کند.</audio>",
        "نتیجه: عنصر audio در یک مثال کاربردی نمایش داده شد.",
        "پخش خودکار را فقط در صورت نیاز و با muted استفاده کنید و همیشه منبع جایگزین بدهید.",
        "html");

    add(682,
        "src Attribute",
        "در این درس «src Attribute» را بررسی می‌کنیم. عنصر audio پخش صدا را در صفحه ممکن می‌کند.",
        ["src Attribute: src، controls، autoplay، loop، muted و preload رفتار پخش را تعیین می‌کنند.", "src Attribute: source برای چند فرمت و fallback برای مرورگرهای قدیمی استفاده می‌شود.", "کاربرد عملی: پخش موسیقی، پادکست، فایل آموزشی و پیام صوتی."],
        "<!-- موضوع: src Attribute -->\n<audio controls><source src=\"sample.mp3\" type=\"audio/mpeg\"></audio>",
        "نتیجه: صفت src منبع صوتی را مشخص می‌کند.",
        "پخش خودکار را فقط در صورت نیاز و با muted استفاده کنید و همیشه منبع جایگزین بدهید.",
        "html");

    add(683,
        "controls Attribute",
        "در این درس «controls Attribute» را بررسی می‌کنیم. عنصر audio پخش صدا را در صفحه ممکن می‌کند.",
        ["controls Attribute: src، controls، autoplay، loop، muted و preload رفتار پخش را تعیین می‌کنند.", "controls Attribute: source برای چند فرمت و fallback برای مرورگرهای قدیمی استفاده می‌شود.", "کاربرد عملی: پخش موسیقی، پادکست، فایل آموزشی و پیام صوتی."],
        "<!-- موضوع: controls Attribute -->\n<audio controls src=\"sample.mp3\">پخش‌کنندهٔ صدا</audio>",
        "نتیجه: کنترل‌های پخش صدا نمایش داده می‌شوند.",
        "پخش خودکار را فقط در صورت نیاز و با muted استفاده کنید و همیشه منبع جایگزین بدهید.",
        "html");

    add(684,
        "autoplay Attribute",
        "در این درس «autoplay Attribute» را بررسی می‌کنیم. عنصر audio پخش صدا را در صفحه ممکن می‌کند.",
        ["autoplay Attribute: src، controls، autoplay، loop، muted و preload رفتار پخش را تعیین می‌کنند.", "autoplay Attribute: source برای چند فرمت و fallback برای مرورگرهای قدیمی استفاده می‌شود.", "کاربرد عملی: پخش موسیقی، پادکست، فایل آموزشی و پیام صوتی."],
        "<!-- موضوع: autoplay Attribute -->\n<audio autoplay muted controls src=\"sample.mp3\"></audio>",
        "نتیجه: پخش خودکار همراه با controls و muted تنظیم شد.",
        "پخش خودکار را فقط در صورت نیاز و با muted استفاده کنید و همیشه منبع جایگزین بدهید.",
        "html");

    add(685,
        "loop Attribute",
        "در این درس «loop Attribute» را بررسی می‌کنیم. عنصر audio پخش صدا را در صفحه ممکن می‌کند.",
        ["loop Attribute: src، controls، autoplay، loop، muted و preload رفتار پخش را تعیین می‌کنند.", "loop Attribute: source برای چند فرمت و fallback برای مرورگرهای قدیمی استفاده می‌شود.", "کاربرد عملی: پخش موسیقی، پادکست، فایل آموزشی و پیام صوتی."],
        "<!-- موضوع: loop Attribute -->\n<audio controls loop src=\"music.mp3\"></audio>",
        "نتیجه: صدا پس از پایان دوباره از ابتدا پخش می‌شود.",
        "پخش خودکار را فقط در صورت نیاز و با muted استفاده کنید و همیشه منبع جایگزین بدهید.",
        "html");

    add(686,
        "muted Attribute",
        "در این درس «muted Attribute» را بررسی می‌کنیم. عنصر audio پخش صدا را در صفحه ممکن می‌کند.",
        ["muted Attribute: src، controls، autoplay، loop، muted و preload رفتار پخش را تعیین می‌کنند.", "muted Attribute: source برای چند فرمت و fallback برای مرورگرهای قدیمی استفاده می‌شود.", "کاربرد عملی: پخش موسیقی، پادکست، فایل آموزشی و پیام صوتی."],
        "<!-- موضوع: muted Attribute -->\n<audio controls muted src=\"music.mp3\"></audio>",
        "نتیجه: صدا در حالت بی‌صدا شروع می‌شود.",
        "پخش خودکار را فقط در صورت نیاز و با muted استفاده کنید و همیشه منبع جایگزین بدهید.",
        "html");

    add(687,
        "preload Attribute",
        "در این درس «preload Attribute» را بررسی می‌کنیم. عنصر audio پخش صدا را در صفحه ممکن می‌کند.",
        ["preload Attribute: src، controls، autoplay، loop، muted و preload رفتار پخش را تعیین می‌کنند.", "preload Attribute: source برای چند فرمت و fallback برای مرورگرهای قدیمی استفاده می‌شود.", "کاربرد عملی: پخش موسیقی، پادکست، فایل آموزشی و پیام صوتی."],
        "<!-- موضوع: preload Attribute -->\n<audio controls preload=\"metadata\" src=\"sample.mp3\"></audio>",
        "نتیجه: فقط متادیتای صدا از ابتدا بارگذاری می‌شود.",
        "پخش خودکار را فقط در صورت نیاز و با muted استفاده کنید و همیشه منبع جایگزین بدهید.",
        "html");

    add(688,
        "Audio Sources",
        "در این درس «Audio Sources» را بررسی می‌کنیم. عنصر audio پخش صدا را در صفحه ممکن می‌کند.",
        ["Audio Sources: src، controls، autoplay، loop، muted و preload رفتار پخش را تعیین می‌کنند.", "Audio Sources: source برای چند فرمت و fallback برای مرورگرهای قدیمی استفاده می‌شود.", "کاربرد عملی: پخش موسیقی، پادکست، فایل آموزشی و پیام صوتی."],
        "<!-- موضوع: Audio Sources -->\n<audio controls>\n  <source src=\"sample.ogg\" type=\"audio/ogg\">\n  <source src=\"sample.mp3\" type=\"audio/mpeg\">\n  مرورگر شما پخش صدا را پشتیبانی نمی‌کند.\n</audio>",
        "نتیجه: مرورگر فرمت پشتیبانی‌شده را از میان منابع انتخاب می‌کند.",
        "پخش خودکار را فقط در صورت نیاز و با muted استفاده کنید و همیشه منبع جایگزین بدهید.",
        "html");

    add(689,
        "<source> Element",
        "در این درس «<source> Element» را بررسی می‌کنیم. عنصر audio پخش صدا را در صفحه ممکن می‌کند.",
        ["<source> Element: src، controls، autoplay، loop، muted و preload رفتار پخش را تعیین می‌کنند.", "<source> Element: source برای چند فرمت و fallback برای مرورگرهای قدیمی استفاده می‌شود.", "کاربرد عملی: پخش موسیقی، پادکست، فایل آموزشی و پیام صوتی."],
        "<!-- موضوع: <source> Element -->\n<video controls width=\"480\" height=\"270\"><source src=\"clip.webm\" type=\"video/webm\"><source src=\"clip.mp4\" type=\"video/mp4\"></video>",
        "نتیجه: عنصر source در یک مثال کاربردی نمایش داده شد.",
        "پخش خودکار را فقط در صورت نیاز و با muted استفاده کنید و همیشه منبع جایگزین بدهید.",
        "html");

    add(690,
        "Multiple Audio Formats",
        "در این درس «Multiple Audio Formats» را بررسی می‌کنیم. عنصر audio پخش صدا را در صفحه ممکن می‌کند.",
        ["Multiple Audio Formats: src، controls، autoplay، loop، muted و preload رفتار پخش را تعیین می‌کنند.", "Multiple Audio Formats: source برای چند فرمت و fallback برای مرورگرهای قدیمی استفاده می‌شود.", "کاربرد عملی: پخش موسیقی، پادکست، فایل آموزشی و پیام صوتی."],
        "<!-- موضوع: Multiple Audio Formats -->\n<audio controls>\n  <source src=\"sample.ogg\" type=\"audio/ogg\">\n  <source src=\"sample.mp3\" type=\"audio/mpeg\">\n  مرورگر شما پخش صدا را پشتیبانی نمی‌کند.\n</audio>",
        "نتیجه: مرورگر فرمت پشتیبانی‌شده را از میان منابع انتخاب می‌کند.",
        "پخش خودکار را فقط در صورت نیاز و با muted استفاده کنید و همیشه منبع جایگزین بدهید.",
        "html");

    add(691,
        "Audio MIME Types",
        "در این درس «Audio MIME Types» را بررسی می‌کنیم. عنصر audio پخش صدا را در صفحه ممکن می‌کند.",
        ["Audio MIME Types: src، controls، autoplay، loop، muted و preload رفتار پخش را تعیین می‌کنند.", "Audio MIME Types: source برای چند فرمت و fallback برای مرورگرهای قدیمی استفاده می‌شود.", "کاربرد عملی: پخش موسیقی، پادکست، فایل آموزشی و پیام صوتی."],
        "<!-- موضوع: Audio MIME Types -->\n<audio controls>\n  <source src=\"sample.ogg\" type=\"audio/ogg\">\n  <source src=\"sample.mp3\" type=\"audio/mpeg\">\n  مرورگر شما پخش صدا را پشتیبانی نمی‌کند.\n</audio>",
        "نتیجه: مرورگر فرمت پشتیبانی‌شده را از میان منابع انتخاب می‌کند.",
        "پخش خودکار را فقط در صورت نیاز و با muted استفاده کنید و همیشه منبع جایگزین بدهید.",
        "html");

    add(692,
        "Audio Fallback Content",
        "در این درس «Audio Fallback Content» را بررسی می‌کنیم. عنصر audio پخش صدا را در صفحه ممکن می‌کند.",
        ["Audio Fallback Content: src، controls، autoplay، loop، muted و preload رفتار پخش را تعیین می‌کنند.", "Audio Fallback Content: source برای چند فرمت و fallback برای مرورگرهای قدیمی استفاده می‌شود.", "کاربرد عملی: پخش موسیقی، پادکست، فایل آموزشی و پیام صوتی."],
        "<!-- موضوع: Audio Fallback Content -->\n<audio controls src=\"sample.mp3\">مرورگر شما پخش صدا را پشتیبانی نمی‌کند. <a href=\"sample.mp3\">دانلود صدا</a></audio>",
        "نتیجه: در نبود پشتیبانی، متن و پیوند جایگزین نمایش داده می‌شود.",
        "پخش خودکار را فقط در صورت نیاز و با muted استفاده کنید و همیشه منبع جایگزین بدهید.",
        "html");

    add(693,
        "Audio Tracks",
        "در این درس «Audio Tracks» را بررسی می‌کنیم. عنصر audio پخش صدا را در صفحه ممکن می‌کند.",
        ["Audio Tracks: src، controls، autoplay، loop، muted و preload رفتار پخش را تعیین می‌کنند.", "Audio Tracks: source برای چند فرمت و fallback برای مرورگرهای قدیمی استفاده می‌شود.", "کاربرد عملی: پخش موسیقی، پادکست، فایل آموزشی و پیام صوتی."],
        "<!-- موضوع: Audio Tracks -->\n<audio controls src=\"interview.mp3\"></audio>\n<p>متن کامل مصاحبه برای کاربران ناشنوا در این بخش قرار می‌گیرد.</p>",
        "نتیجه: متن جایگزین و توضیح متنی، محتوای صوتی را دسترس‌پذیر می‌کند.",
        "پخش خودکار را فقط در صورت نیاز و با muted استفاده کنید و همیشه منبع جایگزین بدهید.",
        "html");

    add(694,
        "Audio Accessibility",
        "در این درس «Audio Accessibility» را بررسی می‌کنیم. عنصر audio پخش صدا را در صفحه ممکن می‌کند.",
        ["Audio Accessibility: src، controls، autoplay، loop، muted و preload رفتار پخش را تعیین می‌کنند.", "Audio Accessibility: source برای چند فرمت و fallback برای مرورگرهای قدیمی استفاده می‌شود.", "کاربرد عملی: پخش موسیقی، پادکست، فایل آموزشی و پیام صوتی."],
        "<!-- موضوع: Audio Accessibility -->\n<audio controls src=\"interview.mp3\"></audio>\n<p>متن کامل مصاحبه برای کاربران ناشنوا در این بخش قرار می‌گیرد.</p>",
        "نتیجه: متن جایگزین و توضیح متنی، محتوای صوتی را دسترس‌پذیر می‌کند.",
        "پخش خودکار را فقط در صورت نیاز و با muted استفاده کنید و همیشه منبع جایگزین بدهید.",
        "html");

    add(695,
        "Audio Controls",
        "در این درس «Audio Controls» را بررسی می‌کنیم. عنصر audio پخش صدا را در صفحه ممکن می‌کند.",
        ["Audio Controls: src، controls، autoplay، loop، muted و preload رفتار پخش را تعیین می‌کنند.", "Audio Controls: source برای چند فرمت و fallback برای مرورگرهای قدیمی استفاده می‌شود.", "کاربرد عملی: پخش موسیقی، پادکست، فایل آموزشی و پیام صوتی."],
        "<!-- موضوع: Audio Controls -->\n<audio controls src=\"sample.mp3\">پخش‌کنندهٔ صدا</audio>",
        "نتیجه: کنترل‌های پخش صدا نمایش داده می‌شوند.",
        "پخش خودکار را فقط در صورت نیاز و با muted استفاده کنید و همیشه منبع جایگزین بدهید.",
        "html");

    add(696,
        "Audio Browser Support",
        "در این درس «Audio Browser Support» را بررسی می‌کنیم. عنصر audio پخش صدا را در صفحه ممکن می‌کند.",
        ["Audio Browser Support: src، controls، autoplay، loop، muted و preload رفتار پخش را تعیین می‌کنند.", "Audio Browser Support: source برای چند فرمت و fallback برای مرورگرهای قدیمی استفاده می‌شود.", "کاربرد عملی: پخش موسیقی، پادکست، فایل آموزشی و پیام صوتی."],
        "<!-- موضوع: Audio Browser Support -->\n<audio controls>\n  <source src=\"sample.ogg\" type=\"audio/ogg\">\n  <source src=\"sample.mp3\" type=\"audio/mpeg\">\n  مرورگر شما پخش صدا را پشتیبانی نمی‌کند.\n</audio>",
        "نتیجه: مرورگر فرمت پشتیبانی‌شده را از میان منابع انتخاب می‌کند.",
        "پخش خودکار را فقط در صورت نیاز و با muted استفاده کنید و همیشه منبع جایگزین بدهید.",
        "html");

    add(697,
        "Audio Best Practices",
        "در این درس «Audio Best Practices» را بررسی می‌کنیم. عنصر audio پخش صدا را در صفحه ممکن می‌کند.",
        ["Audio Best Practices: src، controls، autoplay، loop، muted و preload رفتار پخش را تعیین می‌کنند.", "Audio Best Practices: source برای چند فرمت و fallback برای مرورگرهای قدیمی استفاده می‌شود.", "کاربرد عملی: پخش موسیقی، پادکست، فایل آموزشی و پیام صوتی."],
        "<!-- موضوع: Audio Best Practices -->\n<!-- موضوع: Audio Best Practices -->\n<audio controls preload=\"metadata\">\n  <source src=\"sample.mp3\" type=\"audio/mpeg\">\n  <source src=\"sample.ogg\" type=\"audio/ogg\">\n  مرورگر شما پخش صدا را پشتیبانی نمی‌کند.\n</audio>",
        "نتیجه: پخش‌کنندهٔ صدا با کنترل‌ها و منبع جایگزین در صفحه قرار گرفت.",
        "پخش خودکار را فقط در صورت نیاز و با muted استفاده کنید و همیشه منبع جایگزین بدهید.",
        "html");

})();
