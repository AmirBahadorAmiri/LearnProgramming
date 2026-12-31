(function () {
    const add = htmlGroup("47. Responsive HTML and Mobile Web");

    add(1141,
        "Introduction to Mobile-Friendly HTML",
        "در این درس «Introduction to Mobile-Friendly HTML» را بررسی می‌کنیم. HTML واکنش‌گرا و موبایل‌پسند صفحه را با اندازه‌ها، ورودی‌ها و دستگاه‌های مختلف هماهنگ می‌کند.",
        ["Introduction to Mobile-Friendly HTML: viewport، تصاویر و رسانهٔ واکنش‌گرا پایهٔ نمایش درست در موبایل هستند.", "Introduction to Mobile-Friendly HTML: نوع ورودی، inputmode، enterkeyhint و autocomplete تجربهٔ فرم موبایل را بهتر می‌کنند.", "کاربرد عملی: ساخت سایت موبایل‌پسند با منوی واکنش‌گرا و فرم‌های راحت."],
        "<!-- موضوع: Introduction to Mobile-Friendly HTML -->\n<!-- موضوع: Introduction to Mobile-Friendly HTML -->\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<main>\n  <h1>صفحهٔ موبایل‌پسند</h1>\n  <img src=\"photo.jpg\" srcset=\"photo-480.jpg 480w, photo-960.jpg 960w\" sizes=\"(max-width: 600px) 100vw, 600px\" alt=\"عکس واکنش‌گرا\">\n  <form>\n    <label>شماره تماس <input type=\"tel\" name=\"phone\" inputmode=\"tel\" autocomplete=\"tel\" enterkeyhint=\"next\"></label>\n    <button type=\"submit\">ارسال</button>\n  </form>\n</main>",
        "نتیجه: صفحه در نمایشگرهای کوچک و ورودی‌های لمسی مناسب نمایش داده شد.",
        "هرگز بزرگ‌نمایی کاربر را غیرفعال نکنید و هدف‌های لمسی را به اندازهٔ کافی بزرگ نگه دارید.",
        "html");

    add(1142,
        "Responsive Viewport",
        "در این درس «Responsive Viewport» را بررسی می‌کنیم. HTML واکنش‌گرا و موبایل‌پسند صفحه را با اندازه‌ها، ورودی‌ها و دستگاه‌های مختلف هماهنگ می‌کند.",
        ["Responsive Viewport: viewport، تصاویر و رسانهٔ واکنش‌گرا پایهٔ نمایش درست در موبایل هستند.", "Responsive Viewport: نوع ورودی، inputmode، enterkeyhint و autocomplete تجربهٔ فرم موبایل را بهتر می‌کنند.", "کاربرد عملی: ساخت سایت موبایل‌پسند با منوی واکنش‌گرا و فرم‌های راحت."],
        "<!-- موضوع: Responsive Viewport -->\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">",
        "نتیجه: عرض صفحه با عرض دستگاه و مقیاس اولیه ۱ تنظیم شد.",
        "هرگز بزرگ‌نمایی کاربر را غیرفعال نکنید و هدف‌های لمسی را به اندازهٔ کافی بزرگ نگه دارید.",
        "html");

    add(1143,
        "Viewport Meta Tag",
        "در این درس «Viewport Meta Tag» را بررسی می‌کنیم. HTML واکنش‌گرا و موبایل‌پسند صفحه را با اندازه‌ها، ورودی‌ها و دستگاه‌های مختلف هماهنگ می‌کند.",
        ["Viewport Meta Tag: viewport، تصاویر و رسانهٔ واکنش‌گرا پایهٔ نمایش درست در موبایل هستند.", "Viewport Meta Tag: نوع ورودی، inputmode، enterkeyhint و autocomplete تجربهٔ فرم موبایل را بهتر می‌کنند.", "کاربرد عملی: ساخت سایت موبایل‌پسند با منوی واکنش‌گرا و فرم‌های راحت."],
        "<!-- موضوع: Viewport Meta Tag -->\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">",
        "نتیجه: عرض صفحه با عرض دستگاه و مقیاس اولیه ۱ تنظیم شد.",
        "هرگز بزرگ‌نمایی کاربر را غیرفعال نکنید و هدف‌های لمسی را به اندازهٔ کافی بزرگ نگه دارید.",
        "html");

    add(1144,
        "Mobile Browser Rendering",
        "در این درس «Mobile Browser Rendering» را بررسی می‌کنیم. HTML واکنش‌گرا و موبایل‌پسند صفحه را با اندازه‌ها، ورودی‌ها و دستگاه‌های مختلف هماهنگ می‌کند.",
        ["Mobile Browser Rendering: viewport، تصاویر و رسانهٔ واکنش‌گرا پایهٔ نمایش درست در موبایل هستند.", "Mobile Browser Rendering: نوع ورودی، inputmode، enterkeyhint و autocomplete تجربهٔ فرم موبایل را بهتر می‌کنند.", "کاربرد عملی: ساخت سایت موبایل‌پسند با منوی واکنش‌گرا و فرم‌های راحت."],
        "<!-- موضوع: Mobile Browser Rendering -->\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<main><h1>نمایش موبایل</h1><p>عرض و مقیاس صفحه با دستگاه هماهنگ شد.</p></main>",
        "نتیجه: صفحه در مرورگر موبایل با مقیاس درست رندر می‌شود.",
        "هرگز بزرگ‌نمایی کاربر را غیرفعال نکنید و هدف‌های لمسی را به اندازهٔ کافی بزرگ نگه دارید.",
        "html");

    add(1145,
        "Responsive Images",
        "در این درس «Responsive Images» را بررسی می‌کنیم. HTML واکنش‌گرا و موبایل‌پسند صفحه را با اندازه‌ها، ورودی‌ها و دستگاه‌های مختلف هماهنگ می‌کند.",
        ["Responsive Images: viewport، تصاویر و رسانهٔ واکنش‌گرا پایهٔ نمایش درست در موبایل هستند.", "Responsive Images: نوع ورودی، inputmode، enterkeyhint و autocomplete تجربهٔ فرم موبایل را بهتر می‌کنند.", "کاربرد عملی: ساخت سایت موبایل‌پسند با منوی واکنش‌گرا و فرم‌های راحت."],
        "<!-- موضوع: Responsive Images -->\n<img src=\"photo.jpg\" srcset=\"photo-480.jpg 480w, photo-960.jpg 960w\" sizes=\"(max-width: 600px) 100vw, 600px\" alt=\"عکس واکنش‌گرا\" width=\"960\" height=\"640\">",
        "نتیجه: مرورگر تصویر مناسب اندازهٔ نمایشگر را انتخاب می‌کند.",
        "هرگز بزرگ‌نمایی کاربر را غیرفعال نکنید و هدف‌های لمسی را به اندازهٔ کافی بزرگ نگه دارید.",
        "html");

    add(1146,
        "Responsive Media",
        "در این درس «Responsive Media» را بررسی می‌کنیم. HTML واکنش‌گرا و موبایل‌پسند صفحه را با اندازه‌ها، ورودی‌ها و دستگاه‌های مختلف هماهنگ می‌کند.",
        ["Responsive Media: viewport، تصاویر و رسانهٔ واکنش‌گرا پایهٔ نمایش درست در موبایل هستند.", "Responsive Media: نوع ورودی، inputmode، enterkeyhint و autocomplete تجربهٔ فرم موبایل را بهتر می‌کنند.", "کاربرد عملی: ساخت سایت موبایل‌پسند با منوی واکنش‌گرا و فرم‌های راحت."],
        "<!-- موضوع: Responsive Media -->\n<video controls playsinline style=\"width:100%; height:auto\" width=\"640\" height=\"360\" src=\"clip.mp4\"></video>\n<iframe src=\"https://example.com\" title=\"نمونه\" style=\"width:100%; aspect-ratio:16/9; border:0\"></iframe>",
        "نتیجه: ویدیو و iframe با عرض ظرف هماهنگ شدند.",
        "هرگز بزرگ‌نمایی کاربر را غیرفعال نکنید و هدف‌های لمسی را به اندازهٔ کافی بزرگ نگه دارید.",
        "html");

    add(1147,
        "Touch-Friendly HTML Controls",
        "در این درس «Touch-Friendly HTML Controls» را بررسی می‌کنیم. HTML واکنش‌گرا و موبایل‌پسند صفحه را با اندازه‌ها، ورودی‌ها و دستگاه‌های مختلف هماهنگ می‌کند.",
        ["Touch-Friendly HTML Controls: viewport، تصاویر و رسانهٔ واکنش‌گرا پایهٔ نمایش درست در موبایل هستند.", "Touch-Friendly HTML Controls: نوع ورودی، inputmode، enterkeyhint و autocomplete تجربهٔ فرم موبایل را بهتر می‌کنند.", "کاربرد عملی: ساخت سایت موبایل‌پسند با منوی واکنش‌گرا و فرم‌های راحت."],
        "<!-- موضوع: Touch-Friendly HTML Controls -->\n<button type=\"button\" style=\"min-height:44px; min-width:44px\">ذخیره</button>\n<a href=\"/docs\" style=\"display:inline-block; padding:12px 16px\">مستندات</a>",
        "نتیجه: هدف‌های لمسی دست‌کم ۴۴ پیکسل اندازه دارند.",
        "هرگز بزرگ‌نمایی کاربر را غیرفعال نکنید و هدف‌های لمسی را به اندازهٔ کافی بزرگ نگه دارید.",
        "html");

    add(1148,
        "Mobile Forms",
        "در این درس «Mobile Forms» را بررسی می‌کنیم. HTML واکنش‌گرا و موبایل‌پسند صفحه را با اندازه‌ها، ورودی‌ها و دستگاه‌های مختلف هماهنگ می‌کند.",
        ["Mobile Forms: viewport، تصاویر و رسانهٔ واکنش‌گرا پایهٔ نمایش درست در موبایل هستند.", "Mobile Forms: نوع ورودی، inputmode، enterkeyhint و autocomplete تجربهٔ فرم موبایل را بهتر می‌کنند.", "کاربرد عملی: ساخت سایت موبایل‌پسند با منوی واکنش‌گرا و فرم‌های راحت."],
        "<!-- موضوع: Mobile Forms -->\n<form action=\"/contact\" method=\"post\">\n  <label>نام <input type=\"text\" name=\"name\" autocomplete=\"name\" required></label>\n  <label>ایمیل <input type=\"email\" name=\"email\" autocomplete=\"email\" required></label>\n  <button type=\"submit\">ارسال</button>\n</form>",
        "نتیجه: فرم موبایل با فیلدهای مناسب و دکمهٔ بزرگ قابل استفاده است.",
        "هرگز بزرگ‌نمایی کاربر را غیرفعال نکنید و هدف‌های لمسی را به اندازهٔ کافی بزرگ نگه دارید.",
        "html");

    add(1149,
        "Mobile Input Types",
        "در این درس «Mobile Input Types» را بررسی می‌کنیم. HTML واکنش‌گرا و موبایل‌پسند صفحه را با اندازه‌ها، ورودی‌ها و دستگاه‌های مختلف هماهنگ می‌کند.",
        ["Mobile Input Types: viewport، تصاویر و رسانهٔ واکنش‌گرا پایهٔ نمایش درست در موبایل هستند.", "Mobile Input Types: نوع ورودی، inputmode، enterkeyhint و autocomplete تجربهٔ فرم موبایل را بهتر می‌کنند.", "کاربرد عملی: ساخت سایت موبایل‌پسند با منوی واکنش‌گرا و فرم‌های راحت."],
        "<!-- موضوع: Mobile Input Types -->\n<label>ایمیل <input type=\"email\" name=\"email\" autocomplete=\"email\"></label>\n<label>تلفن <input type=\"tel\" name=\"phone\" autocomplete=\"tel\"></label>\n<label>تاریخ <input type=\"date\" name=\"date\"></label>",
        "نتیجه: نوع ورودی، صفحه‌کلید مناسب موبایل را نمایش می‌دهد.",
        "هرگز بزرگ‌نمایی کاربر را غیرفعال نکنید و هدف‌های لمسی را به اندازهٔ کافی بزرگ نگه دارید.",
        "html");

    add(1150,
        "inputmode Attribute",
        "در این درس «inputmode Attribute» را بررسی می‌کنیم. HTML واکنش‌گرا و موبایل‌پسند صفحه را با اندازه‌ها، ورودی‌ها و دستگاه‌های مختلف هماهنگ می‌کند.",
        ["inputmode Attribute: viewport، تصاویر و رسانهٔ واکنش‌گرا پایهٔ نمایش درست در موبایل هستند.", "inputmode Attribute: نوع ورودی، inputmode، enterkeyhint و autocomplete تجربهٔ فرم موبایل را بهتر می‌کنند.", "کاربرد عملی: ساخت سایت موبایل‌پسند با منوی واکنش‌گرا و فرم‌های راحت."],
        "<!-- موضوع: inputmode Attribute -->\n<input type=\"text\" inputmode=\"numeric\" placeholder=\"کد ملی\">",
        "نتیجه: صفت inputmode در این مثال اعمال شد.",
        "هرگز بزرگ‌نمایی کاربر را غیرفعال نکنید و هدف‌های لمسی را به اندازهٔ کافی بزرگ نگه دارید.",
        "html");

    add(1151,
        "enterkeyhint Attribute",
        "در این درس «enterkeyhint Attribute» را بررسی می‌کنیم. HTML واکنش‌گرا و موبایل‌پسند صفحه را با اندازه‌ها، ورودی‌ها و دستگاه‌های مختلف هماهنگ می‌کند.",
        ["enterkeyhint Attribute: viewport، تصاویر و رسانهٔ واکنش‌گرا پایهٔ نمایش درست در موبایل هستند.", "enterkeyhint Attribute: نوع ورودی، inputmode، enterkeyhint و autocomplete تجربهٔ فرم موبایل را بهتر می‌کنند.", "کاربرد عملی: ساخت سایت موبایل‌پسند با منوی واکنش‌گرا و فرم‌های راحت."],
        "<!-- موضوع: enterkeyhint Attribute -->\n<input type=\"search\" enterkeyhint=\"search\" placeholder=\"جستجو\">",
        "نتیجه: صفت enterkeyhint در این مثال اعمال شد.",
        "هرگز بزرگ‌نمایی کاربر را غیرفعال نکنید و هدف‌های لمسی را به اندازهٔ کافی بزرگ نگه دارید.",
        "html");

    add(1152,
        "Autocomplete for Mobile Forms",
        "در این درس «Autocomplete for Mobile Forms» را بررسی می‌کنیم. HTML واکنش‌گرا و موبایل‌پسند صفحه را با اندازه‌ها، ورودی‌ها و دستگاه‌های مختلف هماهنگ می‌کند.",
        ["Autocomplete for Mobile Forms: viewport، تصاویر و رسانهٔ واکنش‌گرا پایهٔ نمایش درست در موبایل هستند.", "Autocomplete for Mobile Forms: نوع ورودی، inputmode، enterkeyhint و autocomplete تجربهٔ فرم موبایل را بهتر می‌کنند.", "کاربرد عملی: ساخت سایت موبایل‌پسند با منوی واکنش‌گرا و فرم‌های راحت."],
        "<!-- موضوع: Autocomplete for Mobile Forms -->\n<form action=\"/contact\" method=\"post\">\n  <label>نام <input type=\"text\" name=\"name\" autocomplete=\"name\" required></label>\n  <label>ایمیل <input type=\"email\" name=\"email\" autocomplete=\"email\" required></label>\n  <button type=\"submit\">ارسال</button>\n</form>",
        "نتیجه: فرم موبایل با فیلدهای مناسب و دکمهٔ بزرگ قابل استفاده است.",
        "هرگز بزرگ‌نمایی کاربر را غیرفعال نکنید و هدف‌های لمسی را به اندازهٔ کافی بزرگ نگه دارید.",
        "html");

    add(1153,
        "Mobile Navigation",
        "در این درس «Mobile Navigation» را بررسی می‌کنیم. HTML واکنش‌گرا و موبایل‌پسند صفحه را با اندازه‌ها، ورودی‌ها و دستگاه‌های مختلف هماهنگ می‌کند.",
        ["Mobile Navigation: viewport، تصاویر و رسانهٔ واکنش‌گرا پایهٔ نمایش درست در موبایل هستند.", "Mobile Navigation: نوع ورودی، inputmode، enterkeyhint و autocomplete تجربهٔ فرم موبایل را بهتر می‌کنند.", "کاربرد عملی: ساخت سایت موبایل‌پسند با منوی واکنش‌گرا و فرم‌های راحت."],
        "<!-- موضوع: Mobile Navigation -->\n<button popovertarget=\"menu\" aria-controls=\"menu\" aria-expanded=\"false\">منو</button>\n<nav id=\"menu\" popover>\n  <ul><li><a href=\"/\">خانه</a></li><li><a href=\"/docs\">مستندات</a></li></ul>\n</nav>",
        "نتیجه: منوی موبایل با popover بدون جاوااسکریپت باز و بسته می‌شود.",
        "هرگز بزرگ‌نمایی کاربر را غیرفعال نکنید و هدف‌های لمسی را به اندازهٔ کافی بزرگ نگه دارید.",
        "html");

    add(1154,
        "Device Capabilities",
        "در این درس «Device Capabilities» را بررسی می‌کنیم. HTML واکنش‌گرا و موبایل‌پسند صفحه را با اندازه‌ها، ورودی‌ها و دستگاه‌های مختلف هماهنگ می‌کند.",
        ["Device Capabilities: viewport، تصاویر و رسانهٔ واکنش‌گرا پایهٔ نمایش درست در موبایل هستند.", "Device Capabilities: نوع ورودی، inputmode، enterkeyhint و autocomplete تجربهٔ فرم موبایل را بهتر می‌کنند.", "کاربرد عملی: ساخت سایت موبایل‌پسند با منوی واکنش‌گرا و فرم‌های راحت."],
        "<!-- موضوع: Device Capabilities -->\n<picture>\n  <source media=\"(max-width: 600px)\" srcset=\"hero-mobile.avif\" type=\"image/avif\">\n  <img src=\"hero-desktop.jpg\" alt=\"بنر\" width=\"1200\" height=\"600\">\n</picture>",
        "نتیجه: منبع تصویر بر اساس اندازهٔ دستگاه انتخاب شد.",
        "هرگز بزرگ‌نمایی کاربر را غیرفعال نکنید و هدف‌های لمسی را به اندازهٔ کافی بزرگ نگه دارید.",
        "html");

    add(1155,
        "Orientation Considerations",
        "در این درس «Orientation Considerations» را بررسی می‌کنیم. HTML واکنش‌گرا و موبایل‌پسند صفحه را با اندازه‌ها، ورودی‌ها و دستگاه‌های مختلف هماهنگ می‌کند.",
        ["Orientation Considerations: viewport، تصاویر و رسانهٔ واکنش‌گرا پایهٔ نمایش درست در موبایل هستند.", "Orientation Considerations: نوع ورودی، inputmode، enterkeyhint و autocomplete تجربهٔ فرم موبایل را بهتر می‌کنند.", "کاربرد عملی: ساخت سایت موبایل‌پسند با منوی واکنش‌گرا و فرم‌های راحت."],
        "<!-- موضوع: Orientation Considerations -->\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<style>@media (orientation: landscape) { main { max-width: 960px; } }</style>\n<main><h1>صفحهٔ چرخش‌پذیر</h1></main>",
        "نتیجه: چیدمان بر اساس جهت افقی یا عمودی صفحه تنظیم می‌شود.",
        "هرگز بزرگ‌نمایی کاربر را غیرفعال نکنید و هدف‌های لمسی را به اندازهٔ کافی بزرگ نگه دارید.",
        "html");

    add(1156,
        "Mobile Accessibility",
        "در این درس «Mobile Accessibility» را بررسی می‌کنیم. HTML واکنش‌گرا و موبایل‌پسند صفحه را با اندازه‌ها، ورودی‌ها و دستگاه‌های مختلف هماهنگ می‌کند.",
        ["Mobile Accessibility: viewport، تصاویر و رسانهٔ واکنش‌گرا پایهٔ نمایش درست در موبایل هستند.", "Mobile Accessibility: نوع ورودی، inputmode، enterkeyhint و autocomplete تجربهٔ فرم موبایل را بهتر می‌کنند.", "کاربرد عملی: ساخت سایت موبایل‌پسند با منوی واکنش‌گرا و فرم‌های راحت."],
        "<!-- موضوع: Mobile Accessibility -->\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<main><h1>صفحهٔ موبایل دسترس‌پذیر</h1><p style=\"font-size:1rem\">متن خوانا با اندازهٔ کافی.</p><button type=\"button\">اقدام اصلی</button></main>",
        "نتیجه: اندازهٔ متن، فاصله‌ها و هدف‌های لمسی برای استفادهٔ موبایل مناسب‌اند.",
        "هرگز بزرگ‌نمایی کاربر را غیرفعال نکنید و هدف‌های لمسی را به اندازهٔ کافی بزرگ نگه دارید.",
        "html");

    add(1157,
        "Responsive HTML Best Practices",
        "در این درس «Responsive HTML Best Practices» را بررسی می‌کنیم. HTML واکنش‌گرا و موبایل‌پسند صفحه را با اندازه‌ها، ورودی‌ها و دستگاه‌های مختلف هماهنگ می‌کند.",
        ["Responsive HTML Best Practices: viewport، تصاویر و رسانهٔ واکنش‌گرا پایهٔ نمایش درست در موبایل هستند.", "Responsive HTML Best Practices: نوع ورودی، inputmode، enterkeyhint و autocomplete تجربهٔ فرم موبایل را بهتر می‌کنند.", "کاربرد عملی: ساخت سایت موبایل‌پسند با منوی واکنش‌گرا و فرم‌های راحت."],
        "<!-- موضوع: Responsive HTML Best Practices -->\n<!-- موضوع: Responsive HTML Best Practices -->\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<main>\n  <h1>صفحهٔ موبایل‌پسند</h1>\n  <img src=\"photo.jpg\" srcset=\"photo-480.jpg 480w, photo-960.jpg 960w\" sizes=\"(max-width: 600px) 100vw, 600px\" alt=\"عکس واکنش‌گرا\">\n  <form>\n    <label>شماره تماس <input type=\"tel\" name=\"phone\" inputmode=\"tel\" autocomplete=\"tel\" enterkeyhint=\"next\"></label>\n    <button type=\"submit\">ارسال</button>\n  </form>\n</main>",
        "نتیجه: صفحه در نمایشگرهای کوچک و ورودی‌های لمسی مناسب نمایش داده شد.",
        "هرگز بزرگ‌نمایی کاربر را غیرفعال نکنید و هدف‌های لمسی را به اندازهٔ کافی بزرگ نگه دارید.",
        "html");

})();
