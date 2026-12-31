(function () {
    const add = cssGroup("16. CSS Box Model and Sizing");

    add(412,
        "Introduction to the Box Model",
        "در این درس «Introduction to the Box Model» را بررسی می‌کنیم. مدل جعبهٔ CSS هر عنصر را به نواحی محتوا، padding، border و margin تقسیم می‌کند و اندازه‌گذاری را توضیح می‌دهد.",
        ["Introduction to the Box Model: box-sizing تعیین می‌کند width و height شامل padding و border باشند یا فقط ناحیهٔ محتوا را اندازه بگیرند.", "Introduction to the Box Model: اندازه‌های ذاتی و بیرونی، محدودیت‌های min/max، نسبت ابعاد و رفتار عناصر inline، block و replaced اندازهٔ نهایی را می‌سازند.", "کاربرد عملی: با box-sizing: border-box محاسبات اندازه ساده‌تر می‌شود و برای رسانه‌ها aspect-ratio از پرش چیدمان جلوگیری می‌کند."],
        ".box {\n  width: 200px;\n  padding: 16px;\n  border: 4px solid #2563eb;\n  margin: 24px;\n}\n/* content-box total width = 200 + 32 + 8 = 240px */",
        "نتیجه: محتوا، padding، border و margin یک جعبهٔ کامل می‌سازند.",
        "همیشه در ذهن داشته باشید که padding و border در مدل content-box به ابعاد اعلام‌شده اضافه می‌شوند.",
        "css");

    add(413,
        "Content Area",
        "در این درس «Content Area» را بررسی می‌کنیم. مدل جعبهٔ CSS هر عنصر را به نواحی محتوا، padding، border و margin تقسیم می‌کند و اندازه‌گذاری را توضیح می‌دهد.",
        ["Content Area: box-sizing تعیین می‌کند width و height شامل padding و border باشند یا فقط ناحیهٔ محتوا را اندازه بگیرند.", "Content Area: اندازه‌های ذاتی و بیرونی، محدودیت‌های min/max، نسبت ابعاد و رفتار عناصر inline، block و replaced اندازهٔ نهایی را می‌سازند.", "کاربرد عملی: با box-sizing: border-box محاسبات اندازه ساده‌تر می‌شود و برای رسانه‌ها aspect-ratio از پرش چیدمان جلوگیری می‌کند."],
        ".content {\n  width: 240px;\n  height: 120px;\n  background: #dbeafe;\n}",
        "نتیجه: ناحیهٔ محتوا ابعاد اعلام‌شدهٔ width و height را می‌گیرد.",
        "همیشه در ذهن داشته باشید که padding و border در مدل content-box به ابعاد اعلام‌شده اضافه می‌شوند.",
        "css");

    add(414,
        "Padding Area",
        "در این درس «Padding Area» را بررسی می‌کنیم. مدل جعبهٔ CSS هر عنصر را به نواحی محتوا، padding، border و margin تقسیم می‌کند و اندازه‌گذاری را توضیح می‌دهد.",
        ["Padding Area: box-sizing تعیین می‌کند width و height شامل padding و border باشند یا فقط ناحیهٔ محتوا را اندازه بگیرند.", "Padding Area: اندازه‌های ذاتی و بیرونی، محدودیت‌های min/max، نسبت ابعاد و رفتار عناصر inline، block و replaced اندازهٔ نهایی را می‌سازند.", "کاربرد عملی: با box-sizing: border-box محاسبات اندازه ساده‌تر می‌شود و برای رسانه‌ها aspect-ratio از پرش چیدمان جلوگیری می‌کند."],
        ".box {\n  padding: 16px;\n  background: #f1f5f9;\n  background-clip: content-box;\n}",
        "نتیجه: ناحیهٔ padding اطراف محتوا قرار می‌گیرد.",
        "همیشه در ذهن داشته باشید که padding و border در مدل content-box به ابعاد اعلام‌شده اضافه می‌شوند.",
        "css");

    add(415,
        "Border Area",
        "در این درس «Border Area» را بررسی می‌کنیم. مدل جعبهٔ CSS هر عنصر را به نواحی محتوا، padding، border و margin تقسیم می‌کند و اندازه‌گذاری را توضیح می‌دهد.",
        ["Border Area: box-sizing تعیین می‌کند width و height شامل padding و border باشند یا فقط ناحیهٔ محتوا را اندازه بگیرند.", "Border Area: اندازه‌های ذاتی و بیرونی، محدودیت‌های min/max، نسبت ابعاد و رفتار عناصر inline، block و replaced اندازهٔ نهایی را می‌سازند.", "کاربرد عملی: با box-sizing: border-box محاسبات اندازه ساده‌تر می‌شود و برای رسانه‌ها aspect-ratio از پرش چیدمان جلوگیری می‌کند."],
        ".box {\n  border: 6px solid #2563eb;\n  padding: 8px;\n}",
        "نتیجه: ناحیهٔ حاشیه دور padding رسم می‌شود.",
        "همیشه در ذهن داشته باشید که padding و border در مدل content-box به ابعاد اعلام‌شده اضافه می‌شوند.",
        "css");

    add(416,
        "Margin Area",
        "در این درس «Margin Area» را بررسی می‌کنیم. مدل جعبهٔ CSS هر عنصر را به نواحی محتوا، padding، border و margin تقسیم می‌کند و اندازه‌گذاری را توضیح می‌دهد.",
        ["Margin Area: box-sizing تعیین می‌کند width و height شامل padding و border باشند یا فقط ناحیهٔ محتوا را اندازه بگیرند.", "Margin Area: اندازه‌های ذاتی و بیرونی، محدودیت‌های min/max، نسبت ابعاد و رفتار عناصر inline، block و replaced اندازهٔ نهایی را می‌سازند.", "کاربرد عملی: با box-sizing: border-box محاسبات اندازه ساده‌تر می‌شود و برای رسانه‌ها aspect-ratio از پرش چیدمان جلوگیری می‌کند."],
        ".box {\n  margin: 24px;\n  background: #e2e8f0;\n}",
        "نتیجه: ناحیهٔ حاشیه فضای بیرون جعبه را جدا می‌کند.",
        "همیشه در ذهن داشته باشید که padding و border در مدل content-box به ابعاد اعلام‌شده اضافه می‌شوند.",
        "css");

    add(417,
        "Content-Box",
        "در این درس «Content-Box» را بررسی می‌کنیم. مدل جعبهٔ CSS هر عنصر را به نواحی محتوا، padding، border و margin تقسیم می‌کند و اندازه‌گذاری را توضیح می‌دهد.",
        ["Content-Box: box-sizing تعیین می‌کند width و height شامل padding و border باشند یا فقط ناحیهٔ محتوا را اندازه بگیرند.", "Content-Box: اندازه‌های ذاتی و بیرونی، محدودیت‌های min/max، نسبت ابعاد و رفتار عناصر inline، block و replaced اندازهٔ نهایی را می‌سازند.", "کاربرد عملی: با box-sizing: border-box محاسبات اندازه ساده‌تر می‌شود و برای رسانه‌ها aspect-ratio از پرش چیدمان جلوگیری می‌کند."],
        ".box {\n  box-sizing: content-box;\n  width: 200px;\n  padding: 20px;\n}\n/* total width = 240px */",
        "نتیجه: در content-box، padding به عرض اضافه می‌شود.",
        "همیشه در ذهن داشته باشید که padding و border در مدل content-box به ابعاد اعلام‌شده اضافه می‌شوند.",
        "css");

    add(418,
        "Border-Box",
        "در این درس «Border-Box» را بررسی می‌کنیم. مدل جعبهٔ CSS هر عنصر را به نواحی محتوا، padding، border و margin تقسیم می‌کند و اندازه‌گذاری را توضیح می‌دهد.",
        ["Border-Box: box-sizing تعیین می‌کند width و height شامل padding و border باشند یا فقط ناحیهٔ محتوا را اندازه بگیرند.", "Border-Box: اندازه‌های ذاتی و بیرونی، محدودیت‌های min/max، نسبت ابعاد و رفتار عناصر inline، block و replaced اندازهٔ نهایی را می‌سازند.", "کاربرد عملی: با box-sizing: border-box محاسبات اندازه ساده‌تر می‌شود و برای رسانه‌ها aspect-ratio از پرش چیدمان جلوگیری می‌کند."],
        ".box {\n  box-sizing: border-box;\n  width: 200px;\n  padding: 20px;\n}\n/* total width stays 200px */",
        "نتیجه: در border-box، padding و border داخل عرض قرار می‌گیرند.",
        "همیشه در ذهن داشته باشید که padding و border در مدل content-box به ابعاد اعلام‌شده اضافه می‌شوند.",
        "css");

    add(419,
        "box-sizing",
        "در این درس «box-sizing» را بررسی می‌کنیم. مدل جعبهٔ CSS هر عنصر را به نواحی محتوا، padding، border و margin تقسیم می‌کند و اندازه‌گذاری را توضیح می‌دهد.",
        ["box-sizing: box-sizing تعیین می‌کند width و height شامل padding و border باشند یا فقط ناحیهٔ محتوا را اندازه بگیرند.", "box-sizing: اندازه‌های ذاتی و بیرونی، محدودیت‌های min/max، نسبت ابعاد و رفتار عناصر inline، block و replaced اندازهٔ نهایی را می‌سازند.", "کاربرد عملی: با box-sizing: border-box محاسبات اندازه ساده‌تر می‌شود و برای رسانه‌ها aspect-ratio از پرش چیدمان جلوگیری می‌کند."],
        "*, *::before, *::after {\n  box-sizing: border-box;\n}",
        "نتیجه: همهٔ عناصر با مدل border-box اندازه‌گیری می‌شوند.",
        "همیشه در ذهن داشته باشید که padding و border در مدل content-box به ابعاد اعلام‌شده اضافه می‌شوند.",
        "css");

    add(420,
        "Intrinsic Sizing",
        "در این درس «Intrinsic Sizing» را بررسی می‌کنیم. مدل جعبهٔ CSS هر عنصر را به نواحی محتوا، padding، border و margin تقسیم می‌کند و اندازه‌گذاری را توضیح می‌دهد.",
        ["Intrinsic Sizing: box-sizing تعیین می‌کند width و height شامل padding و border باشند یا فقط ناحیهٔ محتوا را اندازه بگیرند.", "Intrinsic Sizing: اندازه‌های ذاتی و بیرونی، محدودیت‌های min/max، نسبت ابعاد و رفتار عناصر inline، block و replaced اندازهٔ نهایی را می‌سازند.", "کاربرد عملی: با box-sizing: border-box محاسبات اندازه ساده‌تر می‌شود و برای رسانه‌ها aspect-ratio از پرش چیدمان جلوگیری می‌کند."],
        ".chip {\n  width: fit-content;\n  padding-inline: 0.75rem;\n}",
        "نتیجه: اندازه بر اساس محتوای خود عنصر تعیین می‌شود.",
        "همیشه در ذهن داشته باشید که padding و border در مدل content-box به ابعاد اعلام‌شده اضافه می‌شوند.",
        "css");

    add(421,
        "Extrinsic Sizing",
        "در این درس «Extrinsic Sizing» را بررسی می‌کنیم. مدل جعبهٔ CSS هر عنصر را به نواحی محتوا، padding، border و margin تقسیم می‌کند و اندازه‌گذاری را توضیح می‌دهد.",
        ["Extrinsic Sizing: box-sizing تعیین می‌کند width و height شامل padding و border باشند یا فقط ناحیهٔ محتوا را اندازه بگیرند.", "Extrinsic Sizing: اندازه‌های ذاتی و بیرونی، محدودیت‌های min/max، نسبت ابعاد و رفتار عناصر inline، block و replaced اندازهٔ نهایی را می‌سازند.", "کاربرد عملی: با box-sizing: border-box محاسبات اندازه ساده‌تر می‌شود و برای رسانه‌ها aspect-ratio از پرش چیدمان جلوگیری می‌کند."],
        ".panel {\n  width: min(100%, 32rem);\n}",
        "نتیجه: اندازه از بیرون (عرض والد یا مقدار ثابت) تعیین می‌شود.",
        "همیشه در ذهن داشته باشید که padding و border در مدل content-box به ابعاد اعلام‌شده اضافه می‌شوند.",
        "css");

    add(422,
        "width",
        "در این درس «width» را بررسی می‌کنیم. مدل جعبهٔ CSS هر عنصر را به نواحی محتوا، padding، border و margin تقسیم می‌کند و اندازه‌گذاری را توضیح می‌دهد.",
        ["width: box-sizing تعیین می‌کند width و height شامل padding و border باشند یا فقط ناحیهٔ محتوا را اندازه بگیرند.", "width: اندازه‌های ذاتی و بیرونی، محدودیت‌های min/max، نسبت ابعاد و رفتار عناصر inline، block و replaced اندازهٔ نهایی را می‌سازند.", "کاربرد عملی: با box-sizing: border-box محاسبات اندازه ساده‌تر می‌شود و برای رسانه‌ها aspect-ratio از پرش چیدمان جلوگیری می‌کند."],
        ".box {\n  width: 320px;\n}",
        "نتیجه: ویژگی width روی عنصر نمونه اعمال می‌شود.",
        "همیشه در ذهن داشته باشید که padding و border در مدل content-box به ابعاد اعلام‌شده اضافه می‌شوند.",
        "css");

    add(423,
        "height",
        "در این درس «height» را بررسی می‌کنیم. مدل جعبهٔ CSS هر عنصر را به نواحی محتوا، padding، border و margin تقسیم می‌کند و اندازه‌گذاری را توضیح می‌دهد.",
        ["height: box-sizing تعیین می‌کند width و height شامل padding و border باشند یا فقط ناحیهٔ محتوا را اندازه بگیرند.", "height: اندازه‌های ذاتی و بیرونی، محدودیت‌های min/max، نسبت ابعاد و رفتار عناصر inline، block و replaced اندازهٔ نهایی را می‌سازند.", "کاربرد عملی: با box-sizing: border-box محاسبات اندازه ساده‌تر می‌شود و برای رسانه‌ها aspect-ratio از پرش چیدمان جلوگیری می‌کند."],
        ".box {\n  height: 180px;\n}",
        "نتیجه: ویژگی height روی عنصر نمونه اعمال می‌شود.",
        "همیشه در ذهن داشته باشید که padding و border در مدل content-box به ابعاد اعلام‌شده اضافه می‌شوند.",
        "css");

    add(424,
        "min-width",
        "در این درس «min-width» را بررسی می‌کنیم. مدل جعبهٔ CSS هر عنصر را به نواحی محتوا، padding، border و margin تقسیم می‌کند و اندازه‌گذاری را توضیح می‌دهد.",
        ["min-width: box-sizing تعیین می‌کند width و height شامل padding و border باشند یا فقط ناحیهٔ محتوا را اندازه بگیرند.", "min-width: اندازه‌های ذاتی و بیرونی، محدودیت‌های min/max، نسبت ابعاد و رفتار عناصر inline، block و replaced اندازهٔ نهایی را می‌سازند.", "کاربرد عملی: با box-sizing: border-box محاسبات اندازه ساده‌تر می‌شود و برای رسانه‌ها aspect-ratio از پرش چیدمان جلوگیری می‌کند."],
        ".box {\n  min-width: 200px;\n}",
        "نتیجه: ویژگی min-width روی عنصر نمونه اعمال می‌شود.",
        "همیشه در ذهن داشته باشید که padding و border در مدل content-box به ابعاد اعلام‌شده اضافه می‌شوند.",
        "css");

    add(425,
        "max-width",
        "در این درس «max-width» را بررسی می‌کنیم. مدل جعبهٔ CSS هر عنصر را به نواحی محتوا، padding، border و margin تقسیم می‌کند و اندازه‌گذاری را توضیح می‌دهد.",
        ["max-width: box-sizing تعیین می‌کند width و height شامل padding و border باشند یا فقط ناحیهٔ محتوا را اندازه بگیرند.", "max-width: اندازه‌های ذاتی و بیرونی، محدودیت‌های min/max، نسبت ابعاد و رفتار عناصر inline، block و replaced اندازهٔ نهایی را می‌سازند.", "کاربرد عملی: با box-sizing: border-box محاسبات اندازه ساده‌تر می‌شود و برای رسانه‌ها aspect-ratio از پرش چیدمان جلوگیری می‌کند."],
        ".box {\n  max-width: 480px;\n}",
        "نتیجه: ویژگی max-width روی عنصر نمونه اعمال می‌شود.",
        "همیشه در ذهن داشته باشید که padding و border در مدل content-box به ابعاد اعلام‌شده اضافه می‌شوند.",
        "css");

    add(426,
        "min-height",
        "در این درس «min-height» را بررسی می‌کنیم. مدل جعبهٔ CSS هر عنصر را به نواحی محتوا، padding، border و margin تقسیم می‌کند و اندازه‌گذاری را توضیح می‌دهد.",
        ["min-height: box-sizing تعیین می‌کند width و height شامل padding و border باشند یا فقط ناحیهٔ محتوا را اندازه بگیرند.", "min-height: اندازه‌های ذاتی و بیرونی، محدودیت‌های min/max، نسبت ابعاد و رفتار عناصر inline، block و replaced اندازهٔ نهایی را می‌سازند.", "کاربرد عملی: با box-sizing: border-box محاسبات اندازه ساده‌تر می‌شود و برای رسانه‌ها aspect-ratio از پرش چیدمان جلوگیری می‌کند."],
        ".box {\n  min-height: 120px;\n}",
        "نتیجه: ویژگی min-height روی عنصر نمونه اعمال می‌شود.",
        "همیشه در ذهن داشته باشید که padding و border در مدل content-box به ابعاد اعلام‌شده اضافه می‌شوند.",
        "css");

    add(427,
        "max-height",
        "در این درس «max-height» را بررسی می‌کنیم. مدل جعبهٔ CSS هر عنصر را به نواحی محتوا، padding، border و margin تقسیم می‌کند و اندازه‌گذاری را توضیح می‌دهد.",
        ["max-height: box-sizing تعیین می‌کند width و height شامل padding و border باشند یا فقط ناحیهٔ محتوا را اندازه بگیرند.", "max-height: اندازه‌های ذاتی و بیرونی، محدودیت‌های min/max، نسبت ابعاد و رفتار عناصر inline، block و replaced اندازهٔ نهایی را می‌سازند.", "کاربرد عملی: با box-sizing: border-box محاسبات اندازه ساده‌تر می‌شود و برای رسانه‌ها aspect-ratio از پرش چیدمان جلوگیری می‌کند."],
        ".box {\n  max-height: 240px;\n}",
        "نتیجه: ویژگی max-height روی عنصر نمونه اعمال می‌شود.",
        "همیشه در ذهن داشته باشید که padding و border در مدل content-box به ابعاد اعلام‌شده اضافه می‌شوند.",
        "css");

    add(428,
        "Inline Element Sizing",
        "در این درس «Inline Element Sizing» را بررسی می‌کنیم. مدل جعبهٔ CSS هر عنصر را به نواحی محتوا، padding، border و margin تقسیم می‌کند و اندازه‌گذاری را توضیح می‌دهد.",
        ["Inline Element Sizing: box-sizing تعیین می‌کند width و height شامل padding و border باشند یا فقط ناحیهٔ محتوا را اندازه بگیرند.", "Inline Element Sizing: اندازه‌های ذاتی و بیرونی، محدودیت‌های min/max، نسبت ابعاد و رفتار عناصر inline، block و replaced اندازهٔ نهایی را می‌سازند.", "کاربرد عملی: با box-sizing: border-box محاسبات اندازه ساده‌تر می‌شود و برای رسانه‌ها aspect-ratio از پرش چیدمان جلوگیری می‌کند."],
        "span {\n  padding: 4px 8px;\n  border: 1px solid #2563eb;\n}\n/* width and height do not apply to non-replaced inline boxes */",
        "نتیجه: عناصر inline به‌طور مستقیم width و height را نمی‌پذیرند.",
        "همیشه در ذهن داشته باشید که padding و border در مدل content-box به ابعاد اعلام‌شده اضافه می‌شوند.",
        "css");

    add(429,
        "Block Element Sizing",
        "در این درس «Block Element Sizing» را بررسی می‌کنیم. مدل جعبهٔ CSS هر عنصر را به نواحی محتوا، padding، border و margin تقسیم می‌کند و اندازه‌گذاری را توضیح می‌دهد.",
        ["Block Element Sizing: box-sizing تعیین می‌کند width و height شامل padding و border باشند یا فقط ناحیهٔ محتوا را اندازه بگیرند.", "Block Element Sizing: اندازه‌های ذاتی و بیرونی، محدودیت‌های min/max، نسبت ابعاد و رفتار عناصر inline، block و replaced اندازهٔ نهایی را می‌سازند.", "کاربرد عملی: با box-sizing: border-box محاسبات اندازه ساده‌تر می‌شود و برای رسانه‌ها aspect-ratio از پرش چیدمان جلوگیری می‌کند."],
        ".content {\n  width: 60%;\n  margin-inline: auto;\n}",
        "نتیجه: عنصر بلوکی می‌تواند عرض درصدی بگیرد.",
        "همیشه در ذهن داشته باشید که padding و border در مدل content-box به ابعاد اعلام‌شده اضافه می‌شوند.",
        "css");

    add(430,
        "Replaced Element Sizing",
        "در این درس «Replaced Element Sizing» را بررسی می‌کنیم. مدل جعبهٔ CSS هر عنصر را به نواحی محتوا، padding، border و margin تقسیم می‌کند و اندازه‌گذاری را توضیح می‌دهد.",
        ["Replaced Element Sizing: box-sizing تعیین می‌کند width و height شامل padding و border باشند یا فقط ناحیهٔ محتوا را اندازه بگیرند.", "Replaced Element Sizing: اندازه‌های ذاتی و بیرونی، محدودیت‌های min/max، نسبت ابعاد و رفتار عناصر inline، block و replaced اندازهٔ نهایی را می‌سازند.", "کاربرد عملی: با box-sizing: border-box محاسبات اندازه ساده‌تر می‌شود و برای رسانه‌ها aspect-ratio از پرش چیدمان جلوگیری می‌کند."],
        "img {\n  width: 100%;\n  height: auto;\n  aspect-ratio: 16 / 9;\n  object-fit: cover;\n}",
        "نتیجه: اندازهٔ عنصر جایگزین با حفظ نسبت ابعاد کنترل می‌شود.",
        "همیشه در ذهن داشته باشید که padding و border در مدل content-box به ابعاد اعلام‌شده اضافه می‌شوند.",
        "css");

    add(431,
        "Aspect Ratio",
        "در این درس «Aspect Ratio» را بررسی می‌کنیم. مدل جعبهٔ CSS هر عنصر را به نواحی محتوا، padding، border و margin تقسیم می‌کند و اندازه‌گذاری را توضیح می‌دهد.",
        ["Aspect Ratio: box-sizing تعیین می‌کند width و height شامل padding و border باشند یا فقط ناحیهٔ محتوا را اندازه بگیرند.", "Aspect Ratio: اندازه‌های ذاتی و بیرونی، محدودیت‌های min/max، نسبت ابعاد و رفتار عناصر inline، block و replaced اندازهٔ نهایی را می‌سازند.", "کاربرد عملی: با box-sizing: border-box محاسبات اندازه ساده‌تر می‌شود و برای رسانه‌ها aspect-ratio از پرش چیدمان جلوگیری می‌کند."],
        ".video {\n  aspect-ratio: 16 / 9;\n  width: 100%;\n  background: #0f172a;\n}",
        "نتیجه: نسبت ابعاد بدون ارتفاع ثابت حفظ می‌شود.",
        "همیشه در ذهن داشته باشید که padding و border در مدل content-box به ابعاد اعلام‌شده اضافه می‌شوند.",
        "css");

    add(432,
        "aspect-ratio",
        "در این درس «aspect-ratio» را بررسی می‌کنیم. مدل جعبهٔ CSS هر عنصر را به نواحی محتوا، padding، border و margin تقسیم می‌کند و اندازه‌گذاری را توضیح می‌دهد.",
        ["aspect-ratio: box-sizing تعیین می‌کند width و height شامل padding و border باشند یا فقط ناحیهٔ محتوا را اندازه بگیرند.", "aspect-ratio: اندازه‌های ذاتی و بیرونی، محدودیت‌های min/max، نسبت ابعاد و رفتار عناصر inline، block و replaced اندازهٔ نهایی را می‌سازند.", "کاربرد عملی: با box-sizing: border-box محاسبات اندازه ساده‌تر می‌شود و برای رسانه‌ها aspect-ratio از پرش چیدمان جلوگیری می‌کند."],
        ".thumb {\n  aspect-ratio: 4 / 3;\n  object-fit: cover;\n}",
        "نتیجه: تصویر بندانگشتی همیشه نسبت ۴ به ۳ دارد.",
        "همیشه در ذهن داشته باشید که padding و border در مدل content-box به ابعاد اعلام‌شده اضافه می‌شوند.",
        "css");

    add(433,
        "box-sizing Best Practices",
        "در این درس «box-sizing Best Practices» را بررسی می‌کنیم. مدل جعبهٔ CSS هر عنصر را به نواحی محتوا، padding، border و margin تقسیم می‌کند و اندازه‌گذاری را توضیح می‌دهد.",
        ["box-sizing Best Practices: box-sizing تعیین می‌کند width و height شامل padding و border باشند یا فقط ناحیهٔ محتوا را اندازه بگیرند.", "box-sizing Best Practices: اندازه‌های ذاتی و بیرونی، محدودیت‌های min/max، نسبت ابعاد و رفتار عناصر inline، block و replaced اندازهٔ نهایی را می‌سازند.", "کاربرد عملی: با box-sizing: border-box محاسبات اندازه ساده‌تر می‌شود و برای رسانه‌ها aspect-ratio از پرش چیدمان جلوگیری می‌کند."],
        "*, *::before, *::after {\n  box-sizing: border-box;\n}\n.card {\n  width: min(100%, 24rem);\n  padding: 1rem;\n}",
        "نتیجه: border-box سراسری محاسبات اندازه را قابل پیش‌بینی می‌کند.",
        "همیشه در ذهن داشته باشید که padding و border در مدل content-box به ابعاد اعلام‌شده اضافه می‌شوند.",
        "css");

    add(434,
        "CSS Box Model Calculations",
        "در این درس «CSS Box Model Calculations» را بررسی می‌کنیم. مدل جعبهٔ CSS هر عنصر را به نواحی محتوا، padding، border و margin تقسیم می‌کند و اندازه‌گذاری را توضیح می‌دهد.",
        ["CSS Box Model Calculations: box-sizing تعیین می‌کند width و height شامل padding و border باشند یا فقط ناحیهٔ محتوا را اندازه بگیرند.", "CSS Box Model Calculations: اندازه‌های ذاتی و بیرونی، محدودیت‌های min/max، نسبت ابعاد و رفتار عناصر inline، block و replaced اندازهٔ نهایی را می‌سازند.", "کاربرد عملی: با box-sizing: border-box محاسبات اندازه ساده‌تر می‌شود و برای رسانه‌ها aspect-ratio از پرش چیدمان جلوگیری می‌کند."],
        ".box {\n  box-sizing: border-box;\n  width: calc(100% - 2rem);\n  padding: 1rem;\n  margin-inline: 1rem;\n}",
        "نتیجه: محاسبهٔ عرض نهایی با در نظر گرفتن padding و margin انجام می‌شود.",
        "همیشه در ذهن داشته باشید که padding و border در مدل content-box به ابعاد اعلام‌شده اضافه می‌شوند.",
        "css");

    add(435,
        "Overflow and Box Dimensions",
        "در این درس «Overflow and Box Dimensions» را بررسی می‌کنیم. مدل جعبهٔ CSS هر عنصر را به نواحی محتوا، padding، border و margin تقسیم می‌کند و اندازه‌گذاری را توضیح می‌دهد.",
        ["Overflow and Box Dimensions: box-sizing تعیین می‌کند width و height شامل padding و border باشند یا فقط ناحیهٔ محتوا را اندازه بگیرند.", "Overflow and Box Dimensions: اندازه‌های ذاتی و بیرونی، محدودیت‌های min/max، نسبت ابعاد و رفتار عناصر inline، block و replaced اندازهٔ نهایی را می‌سازند.", "کاربرد عملی: با box-sizing: border-box محاسبات اندازه ساده‌تر می‌شود و برای رسانه‌ها aspect-ratio از پرش چیدمان جلوگیری می‌کند."],
        ".box {\n  box-sizing: border-box;\n  width: 240px;\n  height: 120px;\n  overflow: auto;\n}",
        "نتیجه: محتوای بزرگ‌تر از جعبه اسکرول می‌خورد.",
        "همیشه در ذهن داشته باشید که padding و border در مدل content-box به ابعاد اعلام‌شده اضافه می‌شوند.",
        "css");

})();
