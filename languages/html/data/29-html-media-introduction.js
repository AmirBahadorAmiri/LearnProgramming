(function () {
    const add = htmlGroup("29. HTML Media Introduction");

    add(668,
        "Introduction to HTML Media",
        "در این درس «Introduction to HTML Media» را بررسی می‌کنیم. رسانه‌های جاسازی‌شده صدا و تصویر را مستقیماً در صفحهٔ وب ارائه می‌کنند.",
        ["Introduction to HTML Media: audio و video با منبع، کنترل‌ها، پیش‌بارگذاری و متن جایگزین کار می‌کنند.", "Introduction to HTML Media: فرمت‌ها، MIME typeها، سیاست‌های پخش خودکار و کارایی نقش مهمی دارند.", "کاربرد عملی: پخش‌کنندهٔ صدا، ویدیوی آموزشی و گالری رسانه‌ای."],
        "<!-- موضوع: Introduction to HTML Media -->\n<!-- موضوع: Introduction to HTML Media -->\n<video controls width=\"480\" height=\"270\" poster=\"cover.jpg\">\n  <source src=\"clip.mp4\" type=\"video/mp4\">\n  <track kind=\"subtitles\" src=\"fa.vtt\" srclang=\"fa\" label=\"فارسی\" default>\n  مرورگر شما پخش ویدیو را پشتیبانی نمی‌کند.\n</video>",
        "نتیجه: رسانه با کنترل‌ها، منبع جایگزین و انتقال‌پذیری مناسب نمایش داده شد.",
        "همیشه controls، transcript یا caption و fallback مناسب فراهم کنید.",
        "html");

    add(669,
        "Embedded Media",
        "در این درس «Embedded Media» را بررسی می‌کنیم. رسانه‌های جاسازی‌شده صدا و تصویر را مستقیماً در صفحهٔ وب ارائه می‌کنند.",
        ["Embedded Media: audio و video با منبع، کنترل‌ها، پیش‌بارگذاری و متن جایگزین کار می‌کنند.", "Embedded Media: فرمت‌ها، MIME typeها، سیاست‌های پخش خودکار و کارایی نقش مهمی دارند.", "کاربرد عملی: پخش‌کنندهٔ صدا، ویدیوی آموزشی و گالری رسانه‌ای."],
        "<!-- موضوع: Embedded Media -->\n<!-- موضوع: Embedded Media -->\n<video controls width=\"480\" height=\"270\" poster=\"cover.jpg\">\n  <source src=\"clip.mp4\" type=\"video/mp4\">\n  <track kind=\"subtitles\" src=\"fa.vtt\" srclang=\"fa\" label=\"فارسی\" default>\n  مرورگر شما پخش ویدیو را پشتیبانی نمی‌کند.\n</video>",
        "نتیجه: رسانه با کنترل‌ها، منبع جایگزین و انتقال‌پذیری مناسب نمایش داده شد.",
        "همیشه controls، transcript یا caption و fallback مناسب فراهم کنید.",
        "html");

    add(670,
        "Media Sources",
        "در این درس «Media Sources» را بررسی می‌کنیم. رسانه‌های جاسازی‌شده صدا و تصویر را مستقیماً در صفحهٔ وب ارائه می‌کنند.",
        ["Media Sources: audio و video با منبع، کنترل‌ها، پیش‌بارگذاری و متن جایگزین کار می‌کنند.", "Media Sources: فرمت‌ها، MIME typeها، سیاست‌های پخش خودکار و کارایی نقش مهمی دارند.", "کاربرد عملی: پخش‌کنندهٔ صدا، ویدیوی آموزشی و گالری رسانه‌ای."],
        "<!-- موضوع: Media Sources -->\n<video controls width=\"480\"><source src=\"clip.webm\" type=\"video/webm\"><source src=\"clip.mp4\" type=\"video/mp4\"></video>",
        "نتیجه: مرورگر نخستین منبع سازگار را انتخاب می‌کند.",
        "همیشه controls، transcript یا caption و fallback مناسب فراهم کنید.",
        "html");

    add(671,
        "Media MIME Types",
        "در این درس «Media MIME Types» را بررسی می‌کنیم. رسانه‌های جاسازی‌شده صدا و تصویر را مستقیماً در صفحهٔ وب ارائه می‌کنند.",
        ["Media MIME Types: audio و video با منبع، کنترل‌ها، پیش‌بارگذاری و متن جایگزین کار می‌کنند.", "Media MIME Types: فرمت‌ها، MIME typeها، سیاست‌های پخش خودکار و کارایی نقش مهمی دارند.", "کاربرد عملی: پخش‌کنندهٔ صدا، ویدیوی آموزشی و گالری رسانه‌ای."],
        "<!-- موضوع: Media MIME Types -->\n<audio controls><source src=\"sound.mp3\" type=\"audio/mpeg\"><source src=\"sound.ogg\" type=\"audio/ogg\"></audio>",
        "نتیجه: نوع MIME هر منبع به مرورگر کمک می‌کند فرمت مناسب را انتخاب کند.",
        "همیشه controls، transcript یا caption و fallback مناسب فراهم کنید.",
        "html");

    add(672,
        "Media Fallback Content",
        "در این درس «Media Fallback Content» را بررسی می‌کنیم. رسانه‌های جاسازی‌شده صدا و تصویر را مستقیماً در صفحهٔ وب ارائه می‌کنند.",
        ["Media Fallback Content: audio و video با منبع، کنترل‌ها، پیش‌بارگذاری و متن جایگزین کار می‌کنند.", "Media Fallback Content: فرمت‌ها، MIME typeها، سیاست‌های پخش خودکار و کارایی نقش مهمی دارند.", "کاربرد عملی: پخش‌کنندهٔ صدا، ویدیوی آموزشی و گالری رسانه‌ای."],
        "<!-- موضوع: Media Fallback Content -->\n<video controls width=\"480\"><source src=\"clip.mp4\" type=\"video/mp4\">مرورگر شما پخش ویدیو را پشتیبانی نمی‌کند. <a href=\"clip.mp4\">دانلود ویدیو</a></video>",
        "نتیجه: در صورت پشتیبانی نشدن، متن و پیوند جایگزین نمایش داده می‌شود.",
        "همیشه controls، transcript یا caption و fallback مناسب فراهم کنید.",
        "html");

    add(673,
        "Media Accessibility",
        "در این درس «Media Accessibility» را بررسی می‌کنیم. رسانه‌های جاسازی‌شده صدا و تصویر را مستقیماً در صفحهٔ وب ارائه می‌کنند.",
        ["Media Accessibility: audio و video با منبع، کنترل‌ها، پیش‌بارگذاری و متن جایگزین کار می‌کنند.", "Media Accessibility: فرمت‌ها، MIME typeها، سیاست‌های پخش خودکار و کارایی نقش مهمی دارند.", "کاربرد عملی: پخش‌کنندهٔ صدا، ویدیوی آموزشی و گالری رسانه‌ای."],
        "<!-- موضوع: Media Accessibility -->\n<video controls width=\"480\"><source src=\"lesson.mp4\" type=\"video/mp4\"><track kind=\"captions\" src=\"fa.vtt\" srclang=\"fa\" label=\"فارسی\" default></video>",
        "نتیجه: زیرنویس و متن جایگزین ویدیو را برای کاربران کمکی قابل استفاده می‌کند.",
        "همیشه controls، transcript یا caption و fallback مناسب فراهم کنید.",
        "html");

    add(674,
        "Media Controls",
        "در این درس «Media Controls» را بررسی می‌کنیم. رسانه‌های جاسازی‌شده صدا و تصویر را مستقیماً در صفحهٔ وب ارائه می‌کنند.",
        ["Media Controls: audio و video با منبع، کنترل‌ها، پیش‌بارگذاری و متن جایگزین کار می‌کنند.", "Media Controls: فرمت‌ها، MIME typeها، سیاست‌های پخش خودکار و کارایی نقش مهمی دارند.", "کاربرد عملی: پخش‌کنندهٔ صدا، ویدیوی آموزشی و گالری رسانه‌ای."],
        "<!-- موضوع: Media Controls -->\n<video controls width=\"480\" src=\"clip.mp4\"></video>",
        "نتیجه: کنترل‌های پخش برای کاربر نمایش داده می‌شوند.",
        "همیشه controls، transcript یا caption و fallback مناسب فراهم کنید.",
        "html");

    add(675,
        "Media Loading",
        "در این درس «Media Loading» را بررسی می‌کنیم. رسانه‌های جاسازی‌شده صدا و تصویر را مستقیماً در صفحهٔ وب ارائه می‌کنند.",
        ["Media Loading: audio و video با منبع، کنترل‌ها، پیش‌بارگذاری و متن جایگزین کار می‌کنند.", "Media Loading: فرمت‌ها، MIME typeها، سیاست‌های پخش خودکار و کارایی نقش مهمی دارند.", "کاربرد عملی: پخش‌کنندهٔ صدا، ویدیوی آموزشی و گالری رسانه‌ای."],
        "<!-- موضوع: Media Loading -->\n<video controls preload=\"metadata\" poster=\"cover.jpg\" width=\"640\" height=\"360\"><source src=\"clip.mp4\" type=\"video/mp4\"></video>",
        "نتیجه: فقط متادیتا و پوستر بارگذاری اولیه می‌شوند و پهنای باند ذخیره می‌شود.",
        "همیشه controls، transcript یا caption و fallback مناسب فراهم کنید.",
        "html");

    add(676,
        "Media Autoplay Policies",
        "در این درس «Media Autoplay Policies» را بررسی می‌کنیم. رسانه‌های جاسازی‌شده صدا و تصویر را مستقیماً در صفحهٔ وب ارائه می‌کنند.",
        ["Media Autoplay Policies: audio و video با منبع، کنترل‌ها، پیش‌بارگذاری و متن جایگزین کار می‌کنند.", "Media Autoplay Policies: فرمت‌ها، MIME typeها، سیاست‌های پخش خودکار و کارایی نقش مهمی دارند.", "کاربرد عملی: پخش‌کنندهٔ صدا، ویدیوی آموزشی و گالری رسانه‌ای."],
        "<!-- موضوع: Media Autoplay Policies -->\n<video autoplay muted loop playsinline width=\"480\" src=\"hero.mp4\"></video>",
        "نتیجه: پخش خودکار فقط با muted و مطابق سیاست مرورگر انجام می‌شود.",
        "همیشه controls، transcript یا caption و fallback مناسب فراهم کنید.",
        "html");

    add(677,
        "Media Browser Support",
        "در این درس «Media Browser Support» را بررسی می‌کنیم. رسانه‌های جاسازی‌شده صدا و تصویر را مستقیماً در صفحهٔ وب ارائه می‌کنند.",
        ["Media Browser Support: audio و video با منبع، کنترل‌ها، پیش‌بارگذاری و متن جایگزین کار می‌کنند.", "Media Browser Support: فرمت‌ها، MIME typeها، سیاست‌های پخش خودکار و کارایی نقش مهمی دارند.", "کاربرد عملی: پخش‌کنندهٔ صدا، ویدیوی آموزشی و گالری رسانه‌ای."],
        "<!-- موضوع: Media Browser Support -->\n<video controls width=\"480\"><source src=\"clip.webm\" type=\"video/webm\"><source src=\"clip.mp4\" type=\"video/mp4\">مرورگر شما ویدیو را پشتیبانی نمی‌کند.</video>",
        "نتیجه: منابع چندفرمتی پشتیبانی مرورگرهای مختلف را پوشش می‌دهند.",
        "همیشه controls، transcript یا caption و fallback مناسب فراهم کنید.",
        "html");

    add(678,
        "Media Performance",
        "در این درس «Media Performance» را بررسی می‌کنیم. رسانه‌های جاسازی‌شده صدا و تصویر را مستقیماً در صفحهٔ وب ارائه می‌کنند.",
        ["Media Performance: audio و video با منبع، کنترل‌ها، پیش‌بارگذاری و متن جایگزین کار می‌کنند.", "Media Performance: فرمت‌ها، MIME typeها، سیاست‌های پخش خودکار و کارایی نقش مهمی دارند.", "کاربرد عملی: پخش‌کنندهٔ صدا، ویدیوی آموزشی و گالری رسانه‌ای."],
        "<!-- موضوع: Media Performance -->\n<video controls preload=\"metadata\" poster=\"cover.jpg\" width=\"640\" height=\"360\"><source src=\"clip.mp4\" type=\"video/mp4\"></video>",
        "نتیجه: فقط متادیتا و پوستر بارگذاری اولیه می‌شوند و پهنای باند ذخیره می‌شود.",
        "همیشه controls، transcript یا caption و fallback مناسب فراهم کنید.",
        "html");

    add(679,
        "Media Best Practices",
        "در این درس «Media Best Practices» را بررسی می‌کنیم. رسانه‌های جاسازی‌شده صدا و تصویر را مستقیماً در صفحهٔ وب ارائه می‌کنند.",
        ["Media Best Practices: audio و video با منبع، کنترل‌ها، پیش‌بارگذاری و متن جایگزین کار می‌کنند.", "Media Best Practices: فرمت‌ها، MIME typeها، سیاست‌های پخش خودکار و کارایی نقش مهمی دارند.", "کاربرد عملی: پخش‌کنندهٔ صدا، ویدیوی آموزشی و گالری رسانه‌ای."],
        "<!-- موضوع: Media Best Practices -->\n<!-- موضوع: Media Best Practices -->\n<video controls width=\"480\" height=\"270\" poster=\"cover.jpg\">\n  <source src=\"clip.mp4\" type=\"video/mp4\">\n  <track kind=\"subtitles\" src=\"fa.vtt\" srclang=\"fa\" label=\"فارسی\" default>\n  مرورگر شما پخش ویدیو را پشتیبانی نمی‌کند.\n</video>",
        "نتیجه: رسانه با کنترل‌ها، منبع جایگزین و انتقال‌پذیری مناسب نمایش داده شد.",
        "همیشه controls، transcript یا caption و fallback مناسب فراهم کنید.",
        "html");

})();
