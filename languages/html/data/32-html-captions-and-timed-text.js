(function () {
    const add = htmlGroup("32. HTML Captions and Timed Text");

    add(723,
        "Introduction to Timed Text",
        "در این درس «Introduction to Timed Text» را بررسی می‌کنیم. متن زمان‌بندی‌شده زیرنویس، توضیح صوتی و فصل‌های ویدیو را ممکن می‌کند.",
        ["Introduction to Timed Text: عنصر track فایل WebVTT را با kind، src، srclang و label به رسانه متصل می‌کند.", "Introduction to Timed Text: TextTrack API و cueها امکان مدیریت برنامه‌ای زیرنویس را می‌دهند.", "کاربرد عملی: افزودن زیرنویس فارسی و انگلیسی، توضیح صوتی و فصل‌بندی ویدیو."],
        "<!-- موضوع: Introduction to Timed Text -->\n<!-- موضوع: Introduction to Timed Text -->\n<video controls width=\"480\" height=\"270\">\n  <source src=\"lesson.mp4\" type=\"video/mp4\">\n  <track kind=\"captions\" src=\"fa.vtt\" srclang=\"fa\" label=\"فارسی\" default>\n  <track kind=\"subtitles\" src=\"en.vtt\" srclang=\"en\" label=\"English\">\n</video>",
        "نتیجه: زیرنویس و متن زمان‌بندی‌شده به رسانه متصل شد.",
        "برای هر ویدیوی آموزشی حداقل یک subtitle یا caption با srclang درست فراهم کنید.",
        "html");

    add(724,
        "<track> Element",
        "در این درس «<track> Element» را بررسی می‌کنیم. متن زمان‌بندی‌شده زیرنویس، توضیح صوتی و فصل‌های ویدیو را ممکن می‌کند.",
        ["<track> Element: عنصر track فایل WebVTT را با kind، src، srclang و label به رسانه متصل می‌کند.", "<track> Element: TextTrack API و cueها امکان مدیریت برنامه‌ای زیرنویس را می‌دهند.", "کاربرد عملی: افزودن زیرنویس فارسی و انگلیسی، توضیح صوتی و فصل‌بندی ویدیو."],
        "<!-- موضوع: <track> Element -->\n<video controls width=\"480\" height=\"270\"><source src=\"clip.mp4\" type=\"video/mp4\"><track kind=\"subtitles\" src=\"fa.vtt\" srclang=\"fa\" label=\"فارسی\" default></video>",
        "نتیجه: عنصر track در یک مثال کاربردی نمایش داده شد.",
        "برای هر ویدیوی آموزشی حداقل یک subtitle یا caption با srclang درست فراهم کنید.",
        "html");

    add(725,
        "WebVTT",
        "در این درس «WebVTT» را بررسی می‌کنیم. متن زمان‌بندی‌شده زیرنویس، توضیح صوتی و فصل‌های ویدیو را ممکن می‌کند.",
        ["WebVTT: عنصر track فایل WebVTT را با kind، src، srclang و label به رسانه متصل می‌کند.", "WebVTT: TextTrack API و cueها امکان مدیریت برنامه‌ای زیرنویس را می‌دهند.", "کاربرد عملی: افزودن زیرنویس فارسی و انگلیسی، توضیح صوتی و فصل‌بندی ویدیو."],
        "WEBVTT\n\n00:00:01.000 --> 00:00:04.000\nسلام! این یک زیرنویس نمونه است.\n\n00:00:05.000 --> 00:00:08.000\nزیرنویس با زمان‌بندی دقیق نمایش داده می‌شود.",
        "نتیجه: فایل WebVTT با هدر و بلوک‌های زمان‌بندی معتبر ساخته شد.",
        "برای هر ویدیوی آموزشی حداقل یک subtitle یا caption با srclang درست فراهم کنید.",
        "text");

    add(726,
        "Subtitle Tracks",
        "در این درس «Subtitle Tracks» را بررسی می‌کنیم. متن زمان‌بندی‌شده زیرنویس، توضیح صوتی و فصل‌های ویدیو را ممکن می‌کند.",
        ["Subtitle Tracks: عنصر track فایل WebVTT را با kind، src، srclang و label به رسانه متصل می‌کند.", "Subtitle Tracks: TextTrack API و cueها امکان مدیریت برنامه‌ای زیرنویس را می‌دهند.", "کاربرد عملی: افزودن زیرنویس فارسی و انگلیسی، توضیح صوتی و فصل‌بندی ویدیو."],
        "<!-- موضوع: Subtitle Tracks -->\n<video controls width=\"480\"><source src=\"lesson.mp4\" type=\"video/mp4\"><track kind=\"subtitles\" src=\"fa.vtt\" srclang=\"fa\" label=\"فارسی\" default></video>",
        "نتیجه: نوع subtitles برای زیرنویس یا توضیح صدا انتخاب شد.",
        "برای هر ویدیوی آموزشی حداقل یک subtitle یا caption با srclang درست فراهم کنید.",
        "html");

    add(727,
        "Caption Tracks",
        "در این درس «Caption Tracks» را بررسی می‌کنیم. متن زمان‌بندی‌شده زیرنویس، توضیح صوتی و فصل‌های ویدیو را ممکن می‌کند.",
        ["Caption Tracks: عنصر track فایل WebVTT را با kind، src، srclang و label به رسانه متصل می‌کند.", "Caption Tracks: TextTrack API و cueها امکان مدیریت برنامه‌ای زیرنویس را می‌دهند.", "کاربرد عملی: افزودن زیرنویس فارسی و انگلیسی، توضیح صوتی و فصل‌بندی ویدیو."],
        "<!-- موضوع: Caption Tracks -->\n<video controls width=\"480\"><source src=\"lesson.mp4\" type=\"video/mp4\"><track kind=\"captions\" src=\"fa.vtt\" srclang=\"fa\" label=\"فارسی\" default></video>",
        "نتیجه: نوع captions برای زیرنویس یا توضیح صدا انتخاب شد.",
        "برای هر ویدیوی آموزشی حداقل یک subtitle یا caption با srclang درست فراهم کنید.",
        "html");

    add(728,
        "Description Tracks",
        "در این درس «Description Tracks» را بررسی می‌کنیم. متن زمان‌بندی‌شده زیرنویس، توضیح صوتی و فصل‌های ویدیو را ممکن می‌کند.",
        ["Description Tracks: عنصر track فایل WebVTT را با kind، src، srclang و label به رسانه متصل می‌کند.", "Description Tracks: TextTrack API و cueها امکان مدیریت برنامه‌ای زیرنویس را می‌دهند.", "کاربرد عملی: افزودن زیرنویس فارسی و انگلیسی، توضیح صوتی و فصل‌بندی ویدیو."],
        "<!-- موضوع: Description Tracks -->\n<video controls width=\"480\"><source src=\"lesson.mp4\" type=\"video/mp4\"><track kind=\"descriptions\" src=\"fa-desc.vtt\" srclang=\"fa\" label=\"توضیح صوتی\"></video>",
        "نتیجه: مسیر توضیح صوتی برای کاربران نابینا اضافه شد.",
        "برای هر ویدیوی آموزشی حداقل یک subtitle یا caption با srclang درست فراهم کنید.",
        "html");

    add(729,
        "Chapters",
        "در این درس «Chapters» را بررسی می‌کنیم. متن زمان‌بندی‌شده زیرنویس، توضیح صوتی و فصل‌های ویدیو را ممکن می‌کند.",
        ["Chapters: عنصر track فایل WebVTT را با kind، src، srclang و label به رسانه متصل می‌کند.", "Chapters: TextTrack API و cueها امکان مدیریت برنامه‌ای زیرنویس را می‌دهند.", "کاربرد عملی: افزودن زیرنویس فارسی و انگلیسی، توضیح صوتی و فصل‌بندی ویدیو."],
        "<!-- موضوع: Chapters -->\n<video controls width=\"480\"><source src=\"lesson.mp4\" type=\"video/mp4\"><track kind=\"chapters\" src=\"chapters.vtt\" srclang=\"fa\" label=\"فصل‌ها\"></video>",
        "نتیجه: فصل‌بندی ویدیو با kind=chapters اضافه شد.",
        "برای هر ویدیوی آموزشی حداقل یک subtitle یا caption با srclang درست فراهم کنید.",
        "html");

    add(730,
        "Metadata Tracks",
        "در این درس «Metadata Tracks» را بررسی می‌کنیم. متن زمان‌بندی‌شده زیرنویس، توضیح صوتی و فصل‌های ویدیو را ممکن می‌کند.",
        ["Metadata Tracks: عنصر track فایل WebVTT را با kind، src، srclang و label به رسانه متصل می‌کند.", "Metadata Tracks: TextTrack API و cueها امکان مدیریت برنامه‌ای زیرنویس را می‌دهند.", "کاربرد عملی: افزودن زیرنویس فارسی و انگلیسی، توضیح صوتی و فصل‌بندی ویدیو."],
        "<!-- موضوع: Metadata Tracks -->\n<video controls width=\"480\"><source src=\"clip.mp4\" type=\"video/mp4\"><track kind=\"metadata\" src=\"meta.vtt\" srclang=\"fa\" label=\"متادیتا\"></video>",
        "نتیجه: متن زمان‌بندی‌شدهٔ متادیتا به ویدیو متصل شد.",
        "برای هر ویدیوی آموزشی حداقل یک subtitle یا caption با srclang درست فراهم کنید.",
        "html");

    add(731,
        "kind Attribute",
        "در این درس «kind Attribute» را بررسی می‌کنیم. متن زمان‌بندی‌شده زیرنویس، توضیح صوتی و فصل‌های ویدیو را ممکن می‌کند.",
        ["kind Attribute: عنصر track فایل WebVTT را با kind، src، srclang و label به رسانه متصل می‌کند.", "kind Attribute: TextTrack API و cueها امکان مدیریت برنامه‌ای زیرنویس را می‌دهند.", "کاربرد عملی: افزودن زیرنویس فارسی و انگلیسی، توضیح صوتی و فصل‌بندی ویدیو."],
        "<!-- موضوع: kind Attribute -->\n<track kind=\"captions\" src=\"fa.vtt\" srclang=\"fa\" label=\"فارسی\" default>",
        "نتیجه: صفت kind نوع متن زمان‌بندی‌شده را تعیین می‌کند.",
        "برای هر ویدیوی آموزشی حداقل یک subtitle یا caption با srclang درست فراهم کنید.",
        "html");

    add(732,
        "src Attribute",
        "در این درس «src Attribute» را بررسی می‌کنیم. متن زمان‌بندی‌شده زیرنویس، توضیح صوتی و فصل‌های ویدیو را ممکن می‌کند.",
        ["src Attribute: عنصر track فایل WebVTT را با kind، src، srclang و label به رسانه متصل می‌کند.", "src Attribute: TextTrack API و cueها امکان مدیریت برنامه‌ای زیرنویس را می‌دهند.", "کاربرد عملی: افزودن زیرنویس فارسی و انگلیسی، توضیح صوتی و فصل‌بندی ویدیو."],
        "<!-- موضوع: src Attribute -->\n<video controls width=\"480\"><source src=\"clip.mp4\" type=\"video/mp4\"><track src=\"fa.vtt\" kind=\"subtitles\" srclang=\"fa\" label=\"فارسی\"></video>",
        "نتیجه: صفت src مسیر فایل WebVTT را مشخص می‌کند.",
        "برای هر ویدیوی آموزشی حداقل یک subtitle یا caption با srclang درست فراهم کنید.",
        "html");

    add(733,
        "srclang Attribute",
        "در این درس «srclang Attribute» را بررسی می‌کنیم. متن زمان‌بندی‌شده زیرنویس، توضیح صوتی و فصل‌های ویدیو را ممکن می‌کند.",
        ["srclang Attribute: عنصر track فایل WebVTT را با kind، src، srclang و label به رسانه متصل می‌کند.", "srclang Attribute: TextTrack API و cueها امکان مدیریت برنامه‌ای زیرنویس را می‌دهند.", "کاربرد عملی: افزودن زیرنویس فارسی و انگلیسی، توضیح صوتی و فصل‌بندی ویدیو."],
        "<!-- موضوع: srclang Attribute -->\n<track kind=\"subtitles\" src=\"en.vtt\" srclang=\"en\" label=\"English\">",
        "نتیجه: صفت srclang در این مثال اعمال شد.",
        "برای هر ویدیوی آموزشی حداقل یک subtitle یا caption با srclang درست فراهم کنید.",
        "html");

    add(734,
        "label Attribute",
        "در این درس «label Attribute» را بررسی می‌کنیم. متن زمان‌بندی‌شده زیرنویس، توضیح صوتی و فصل‌های ویدیو را ممکن می‌کند.",
        ["label Attribute: عنصر track فایل WebVTT را با kind، src، srclang و label به رسانه متصل می‌کند.", "label Attribute: TextTrack API و cueها امکان مدیریت برنامه‌ای زیرنویس را می‌دهند.", "کاربرد عملی: افزودن زیرنویس فارسی و انگلیسی، توضیح صوتی و فصل‌بندی ویدیو."],
        "<!-- موضوع: label Attribute -->\n<label for=\"email\">ایمیل</label>\n<input id=\"email\" type=\"email\" name=\"email\">",
        "نتیجه: صفت label در این مثال اعمال شد.",
        "برای هر ویدیوی آموزشی حداقل یک subtitle یا caption با srclang درست فراهم کنید.",
        "html");

    add(735,
        "default Attribute",
        "در این درس «default Attribute» را بررسی می‌کنیم. متن زمان‌بندی‌شده زیرنویس، توضیح صوتی و فصل‌های ویدیو را ممکن می‌کند.",
        ["default Attribute: عنصر track فایل WebVTT را با kind، src، srclang و label به رسانه متصل می‌کند.", "default Attribute: TextTrack API و cueها امکان مدیریت برنامه‌ای زیرنویس را می‌دهند.", "کاربرد عملی: افزودن زیرنویس فارسی و انگلیسی، توضیح صوتی و فصل‌بندی ویدیو."],
        "<!-- موضوع: default Attribute -->\n<track kind=\"subtitles\" src=\"fa.vtt\" srclang=\"fa\" label=\"فارسی\" default>",
        "نتیجه: صفت default در این مثال اعمال شد.",
        "برای هر ویدیوی آموزشی حداقل یک subtitle یا caption با srclang درست فراهم کنید.",
        "html");

    add(736,
        "TextTrack API",
        "در این درس «TextTrack API» را بررسی می‌کنیم. متن زمان‌بندی‌شده زیرنویس، توضیح صوتی و فصل‌های ویدیو را ممکن می‌کند.",
        ["TextTrack API: عنصر track فایل WebVTT را با kind، src، srclang و label به رسانه متصل می‌کند.", "TextTrack API: TextTrack API و cueها امکان مدیریت برنامه‌ای زیرنویس را می‌دهند.", "کاربرد عملی: افزودن زیرنویس فارسی و انگلیسی، توضیح صوتی و فصل‌بندی ویدیو."],
        "// موضوع: TextTrack API\n<video id=\"player\" controls width=\"480\"><source src=\"clip.mp4\" type=\"video/mp4\"><track kind=\"subtitles\" src=\"fa.vtt\" srclang=\"fa\" label=\"فارسی\" default></video>\n<script>\n  const video = document.getElementById(\"player\");\n  const track = video.textTracks[0];\n  track.mode = \"showing\";\n  console.log(track.cues ? track.cues.length : 0);\n</script>",
        "نتیجه: TextTrack API متن زمان‌بندی‌شده و cueها را در اختیار برنامه می‌گذارد.",
        "برای هر ویدیوی آموزشی حداقل یک subtitle یا caption با srclang درست فراهم کنید.",
        "javascript");

    add(737,
        "Timed Text Cues",
        "در این درس «Timed Text Cues» را بررسی می‌کنیم. متن زمان‌بندی‌شده زیرنویس، توضیح صوتی و فصل‌های ویدیو را ممکن می‌کند.",
        ["Timed Text Cues: عنصر track فایل WebVTT را با kind، src، srclang و label به رسانه متصل می‌کند.", "Timed Text Cues: TextTrack API و cueها امکان مدیریت برنامه‌ای زیرنویس را می‌دهند.", "کاربرد عملی: افزودن زیرنویس فارسی و انگلیسی، توضیح صوتی و فصل‌بندی ویدیو."],
        "// موضوع: Timed Text Cues\n<video id=\"player\" controls width=\"480\"><source src=\"clip.mp4\" type=\"video/mp4\"><track kind=\"subtitles\" src=\"fa.vtt\" srclang=\"fa\" label=\"فارسی\" default></video>\n<script>\n  const video = document.getElementById(\"player\");\n  const track = video.textTracks[0];\n  track.mode = \"showing\";\n  console.log(track.cues ? track.cues.length : 0);\n</script>",
        "نتیجه: TextTrack API متن زمان‌بندی‌شده و cueها را در اختیار برنامه می‌گذارد.",
        "برای هر ویدیوی آموزشی حداقل یک subtitle یا caption با srclang درست فراهم کنید.",
        "javascript");

    add(738,
        "Media Captions",
        "در این درس «Media Captions» را بررسی می‌کنیم. متن زمان‌بندی‌شده زیرنویس، توضیح صوتی و فصل‌های ویدیو را ممکن می‌کند.",
        ["Media Captions: عنصر track فایل WebVTT را با kind، src، srclang و label به رسانه متصل می‌کند.", "Media Captions: TextTrack API و cueها امکان مدیریت برنامه‌ای زیرنویس را می‌دهند.", "کاربرد عملی: افزودن زیرنویس فارسی و انگلیسی، توضیح صوتی و فصل‌بندی ویدیو."],
        "<!-- موضوع: Media Captions -->\n<video controls width=\"480\"><source src=\"lesson.mp4\" type=\"video/mp4\"><track kind=\"captions\" src=\"fa.vtt\" srclang=\"fa\" label=\"فارسی\" default></video>",
        "نتیجه: نوع captions برای زیرنویس یا توضیح صدا انتخاب شد.",
        "برای هر ویدیوی آموزشی حداقل یک subtitle یا caption با srclang درست فراهم کنید.",
        "html");

    add(739,
        "Captions vs Subtitles",
        "در این درس «Captions vs Subtitles» را بررسی می‌کنیم. متن زمان‌بندی‌شده زیرنویس، توضیح صوتی و فصل‌های ویدیو را ممکن می‌کند.",
        ["Captions vs Subtitles: عنصر track فایل WebVTT را با kind، src، srclang و label به رسانه متصل می‌کند.", "Captions vs Subtitles: TextTrack API و cueها امکان مدیریت برنامه‌ای زیرنویس را می‌دهند.", "کاربرد عملی: افزودن زیرنویس فارسی و انگلیسی، توضیح صوتی و فصل‌بندی ویدیو."],
        "<!-- موضوع: Captions vs Subtitles -->\n<video controls width=\"480\"><source src=\"lesson.mp4\" type=\"video/mp4\"><track kind=\"captions\" src=\"fa.vtt\" srclang=\"fa\" label=\"فارسی\" default></video>",
        "نتیجه: نوع captions برای زیرنویس یا توضیح صدا انتخاب شد.",
        "برای هر ویدیوی آموزشی حداقل یک subtitle یا caption با srclang درست فراهم کنید.",
        "html");

    add(740,
        "Audio and Video Transcripts",
        "در این درس «Audio and Video Transcripts» را بررسی می‌کنیم. متن زمان‌بندی‌شده زیرنویس، توضیح صوتی و فصل‌های ویدیو را ممکن می‌کند.",
        ["Audio and Video Transcripts: عنصر track فایل WebVTT را با kind، src، srclang و label به رسانه متصل می‌کند.", "Audio and Video Transcripts: TextTrack API و cueها امکان مدیریت برنامه‌ای زیرنویس را می‌دهند.", "کاربرد عملی: افزودن زیرنویس فارسی و انگلیسی، توضیح صوتی و فصل‌بندی ویدیو."],
        "<!-- موضوع: Audio and Video Transcripts -->\n<video controls width=\"480\" src=\"interview.mp4\"></video>\n<details><summary>متن کامل ویدیو</summary><p>متن گفتگو برای مطالعه و جستجو در این بخش قرار می‌گیرد.</p></details>",
        "نتیجه: متن کامل در دسترس کاربران و موتورهای جستجو قرار گرفت.",
        "برای هر ویدیوی آموزشی حداقل یک subtitle یا caption با srclang درست فراهم کنید.",
        "html");

    add(741,
        "Media Accessibility Best Practices",
        "در این درس «Media Accessibility Best Practices» را بررسی می‌کنیم. متن زمان‌بندی‌شده زیرنویس، توضیح صوتی و فصل‌های ویدیو را ممکن می‌کند.",
        ["Media Accessibility Best Practices: عنصر track فایل WebVTT را با kind، src، srclang و label به رسانه متصل می‌کند.", "Media Accessibility Best Practices: TextTrack API و cueها امکان مدیریت برنامه‌ای زیرنویس را می‌دهند.", "کاربرد عملی: افزودن زیرنویس فارسی و انگلیسی، توضیح صوتی و فصل‌بندی ویدیو."],
        "<!-- موضوع: Media Accessibility Best Practices -->\n<video controls width=\"480\"><source src=\"lesson.mp4\" type=\"video/mp4\"><track kind=\"captions\" src=\"fa.vtt\" srclang=\"fa\" label=\"فارسی\" default></video>\n<p>برای دریافت متن کامل، فایل transcript را باز کنید.</p>",
        "نتیجه: زیرنویس، توضیح و متن جایگزین ویدیو را دسترس‌پذیر می‌کند.",
        "برای هر ویدیوی آموزشی حداقل یک subtitle یا caption با srclang درست فراهم کنید.",
        "html");

})();
