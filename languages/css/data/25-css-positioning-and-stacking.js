(function () {
    const add = cssGroup("25. CSS Positioning and Stacking");

    add(633,
        "Introduction to Positioning",
        "در این درس «Introduction to Positioning» را بررسی می‌کنیم. ویژگی position و آفست‌ها عناصر را در جریان عادی، نسبت به والد، نسبت به viewport یا چسبان قرار می‌دهند.",
        ["Introduction to Positioning: مقادیر static، relative، absolute، fixed و sticky هر یک مبنای موقعیت‌دهی و مشارکت در جریان سند را تغییر می‌دهند.", "Introduction to Positioning: top، right، bottom، left و inset مختصات را تعیین می‌کنند و z-index و stacking context ترتیب روی‌هم‌افتادگی را کنترل می‌کنند.", "کاربرد عملی: برای هدر چسبان، منوی ثابت، نشان‌های روی تصویر، مودال‌ها و لایه‌بندی اجزا از موقعیت‌دهی و z-index استفاده کنید."],
        "/* Introduction to Positioning */\n.container {\n  position: relative;\n}\n.badge {\n  position: absolute;\n  top: 0.5rem;\n  right: 0.5rem;\n  z-index: 10;\n}",
        "نتیجه: عنصر absolute نسبت به والد دارای position: relative قرار می‌گیرد.",
        "ایجاد stacking context‌های غیرضروری با transform یا opacity می‌تواند ترتیب z-index را پیچیده کند؛ ساختار لایه‌ها را ساده نگه دارید.",
        "css");

    add(634,
        "position",
        "در این درس «position» را بررسی می‌کنیم. ویژگی position و آفست‌ها عناصر را در جریان عادی، نسبت به والد، نسبت به viewport یا چسبان قرار می‌دهند.",
        ["position: مقادیر static، relative، absolute، fixed و sticky هر یک مبنای موقعیت‌دهی و مشارکت در جریان سند را تغییر می‌دهند.", "position: top، right، bottom، left و inset مختصات را تعیین می‌کنند و z-index و stacking context ترتیب روی‌هم‌افتادگی را کنترل می‌کنند.", "کاربرد عملی: برای هدر چسبان، منوی ثابت، نشان‌های روی تصویر، مودال‌ها و لایه‌بندی اجزا از موقعیت‌دهی و z-index استفاده کنید."],
        ".box {\n  position: relative;\n}",
        "نتیجه: ویژگی position روی عنصر نمونه اعمال می‌شود.",
        "ایجاد stacking context‌های غیرضروری با transform یا opacity می‌تواند ترتیب z-index را پیچیده کند؛ ساختار لایه‌ها را ساده نگه دارید.",
        "css");

    add(635,
        "Static Positioning",
        "در این درس «Static Positioning» را بررسی می‌کنیم. ویژگی position و آفست‌ها عناصر را در جریان عادی، نسبت به والد، نسبت به viewport یا چسبان قرار می‌دهند.",
        ["Static Positioning: مقادیر static، relative، absolute، fixed و sticky هر یک مبنای موقعیت‌دهی و مشارکت در جریان سند را تغییر می‌دهند.", "Static Positioning: top، right، bottom، left و inset مختصات را تعیین می‌کنند و z-index و stacking context ترتیب روی‌هم‌افتادگی را کنترل می‌کنند.", "کاربرد عملی: برای هدر چسبان، منوی ثابت، نشان‌های روی تصویر، مودال‌ها و لایه‌بندی اجزا از موقعیت‌دهی و z-index استفاده کنید."],
        "/* Static Positioning */\n.container {\n  position: relative;\n}\n.badge {\n  position: absolute;\n  top: 0.5rem;\n  right: 0.5rem;\n  z-index: 10;\n}",
        "نتیجه: عنصر absolute نسبت به والد دارای position: relative قرار می‌گیرد.",
        "ایجاد stacking context‌های غیرضروری با transform یا opacity می‌تواند ترتیب z-index را پیچیده کند؛ ساختار لایه‌ها را ساده نگه دارید.",
        "css");

    add(636,
        "Relative Positioning",
        "در این درس «Relative Positioning» را بررسی می‌کنیم. ویژگی position و آفست‌ها عناصر را در جریان عادی، نسبت به والد، نسبت به viewport یا چسبان قرار می‌دهند.",
        ["Relative Positioning: مقادیر static، relative، absolute، fixed و sticky هر یک مبنای موقعیت‌دهی و مشارکت در جریان سند را تغییر می‌دهند.", "Relative Positioning: top، right، bottom، left و inset مختصات را تعیین می‌کنند و z-index و stacking context ترتیب روی‌هم‌افتادگی را کنترل می‌کنند.", "کاربرد عملی: برای هدر چسبان، منوی ثابت، نشان‌های روی تصویر، مودال‌ها و لایه‌بندی اجزا از موقعیت‌دهی و z-index استفاده کنید."],
        "/* Relative Positioning */\n.parent {\n  position: relative;\n}\n.child {\n  position: absolute;\n  inset-block-start: 1rem;\n  inset-inline-start: 1rem;\n  z-index: 2;\n}",
        "نتیجه: Relative Positioning با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ایجاد stacking context‌های غیرضروری با transform یا opacity می‌تواند ترتیب z-index را پیچیده کند؛ ساختار لایه‌ها را ساده نگه دارید.",
        "css");

    add(637,
        "Absolute Positioning",
        "در این درس «Absolute Positioning» را بررسی می‌کنیم. ویژگی position و آفست‌ها عناصر را در جریان عادی، نسبت به والد، نسبت به viewport یا چسبان قرار می‌دهند.",
        ["Absolute Positioning: مقادیر static، relative، absolute، fixed و sticky هر یک مبنای موقعیت‌دهی و مشارکت در جریان سند را تغییر می‌دهند.", "Absolute Positioning: top، right، bottom، left و inset مختصات را تعیین می‌کنند و z-index و stacking context ترتیب روی‌هم‌افتادگی را کنترل می‌کنند.", "کاربرد عملی: برای هدر چسبان، منوی ثابت، نشان‌های روی تصویر، مودال‌ها و لایه‌بندی اجزا از موقعیت‌دهی و z-index استفاده کنید."],
        "/* Absolute Positioning */\n.parent {\n  position: relative;\n}\n.child {\n  position: absolute;\n  inset-block-start: 1rem;\n  inset-inline-start: 1rem;\n  z-index: 2;\n}",
        "نتیجه: Absolute Positioning با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ایجاد stacking context‌های غیرضروری با transform یا opacity می‌تواند ترتیب z-index را پیچیده کند؛ ساختار لایه‌ها را ساده نگه دارید.",
        "css");

    add(638,
        "Fixed Positioning",
        "در این درس «Fixed Positioning» را بررسی می‌کنیم. ویژگی position و آفست‌ها عناصر را در جریان عادی، نسبت به والد، نسبت به viewport یا چسبان قرار می‌دهند.",
        ["Fixed Positioning: مقادیر static، relative، absolute، fixed و sticky هر یک مبنای موقعیت‌دهی و مشارکت در جریان سند را تغییر می‌دهند.", "Fixed Positioning: top، right، bottom، left و inset مختصات را تعیین می‌کنند و z-index و stacking context ترتیب روی‌هم‌افتادگی را کنترل می‌کنند.", "کاربرد عملی: برای هدر چسبان، منوی ثابت، نشان‌های روی تصویر، مودال‌ها و لایه‌بندی اجزا از موقعیت‌دهی و z-index استفاده کنید."],
        "/* Fixed Positioning */\n.parent {\n  position: relative;\n}\n.child {\n  position: absolute;\n  inset-block-start: 1rem;\n  inset-inline-start: 1rem;\n  z-index: 2;\n}",
        "نتیجه: Fixed Positioning با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ایجاد stacking context‌های غیرضروری با transform یا opacity می‌تواند ترتیب z-index را پیچیده کند؛ ساختار لایه‌ها را ساده نگه دارید.",
        "css");

    add(639,
        "Sticky Positioning",
        "در این درس «Sticky Positioning» را بررسی می‌کنیم. ویژگی position و آفست‌ها عناصر را در جریان عادی، نسبت به والد، نسبت به viewport یا چسبان قرار می‌دهند.",
        ["Sticky Positioning: مقادیر static، relative، absolute، fixed و sticky هر یک مبنای موقعیت‌دهی و مشارکت در جریان سند را تغییر می‌دهند.", "Sticky Positioning: top، right، bottom، left و inset مختصات را تعیین می‌کنند و z-index و stacking context ترتیب روی‌هم‌افتادگی را کنترل می‌کنند.", "کاربرد عملی: برای هدر چسبان، منوی ثابت، نشان‌های روی تصویر، مودال‌ها و لایه‌بندی اجزا از موقعیت‌دهی و z-index استفاده کنید."],
        "/* Sticky Positioning */\n.nav {\n  position: sticky;\n  top: 0;\n  z-index: 50;\n}",
        "نتیجه: Sticky Positioning با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ایجاد stacking context‌های غیرضروری با transform یا opacity می‌تواند ترتیب z-index را پیچیده کند؛ ساختار لایه‌ها را ساده نگه دارید.",
        "css");

    add(640,
        "Containing Blocks",
        "در این درس «Containing Blocks» را بررسی می‌کنیم. ویژگی position و آفست‌ها عناصر را در جریان عادی، نسبت به والد، نسبت به viewport یا چسبان قرار می‌دهند.",
        ["Containing Blocks: مقادیر static، relative، absolute، fixed و sticky هر یک مبنای موقعیت‌دهی و مشارکت در جریان سند را تغییر می‌دهند.", "Containing Blocks: top، right، bottom، left و inset مختصات را تعیین می‌کنند و z-index و stacking context ترتیب روی‌هم‌افتادگی را کنترل می‌کنند.", "کاربرد عملی: برای هدر چسبان، منوی ثابت، نشان‌های روی تصویر، مودال‌ها و لایه‌بندی اجزا از موقعیت‌دهی و z-index استفاده کنید."],
        "/* Containing Blocks */\n.parent {\n  position: relative;\n}\n.child {\n  position: absolute;\n  inset-block-start: 1rem;\n  inset-inline-start: 1rem;\n  z-index: 2;\n}",
        "نتیجه: Containing Blocks با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ایجاد stacking context‌های غیرضروری با transform یا opacity می‌تواند ترتیب z-index را پیچیده کند؛ ساختار لایه‌ها را ساده نگه دارید.",
        "css");

    add(641,
        "top",
        "در این درس «top» را بررسی می‌کنیم. ویژگی position و آفست‌ها عناصر را در جریان عادی، نسبت به والد، نسبت به viewport یا چسبان قرار می‌دهند.",
        ["top: مقادیر static، relative، absolute، fixed و sticky هر یک مبنای موقعیت‌دهی و مشارکت در جریان سند را تغییر می‌دهند.", "top: top، right، bottom، left و inset مختصات را تعیین می‌کنند و z-index و stacking context ترتیب روی‌هم‌افتادگی را کنترل می‌کنند.", "کاربرد عملی: برای هدر چسبان، منوی ثابت، نشان‌های روی تصویر، مودال‌ها و لایه‌بندی اجزا از موقعیت‌دهی و z-index استفاده کنید."],
        ".box {\n  top: 12px;\n}",
        "نتیجه: ویژگی top روی عنصر نمونه اعمال می‌شود.",
        "ایجاد stacking context‌های غیرضروری با transform یا opacity می‌تواند ترتیب z-index را پیچیده کند؛ ساختار لایه‌ها را ساده نگه دارید.",
        "css");

    add(642,
        "right",
        "در این درس «right» را بررسی می‌کنیم. ویژگی position و آفست‌ها عناصر را در جریان عادی، نسبت به والد، نسبت به viewport یا چسبان قرار می‌دهند.",
        ["right: مقادیر static، relative، absolute، fixed و sticky هر یک مبنای موقعیت‌دهی و مشارکت در جریان سند را تغییر می‌دهند.", "right: top، right، bottom، left و inset مختصات را تعیین می‌کنند و z-index و stacking context ترتیب روی‌هم‌افتادگی را کنترل می‌کنند.", "کاربرد عملی: برای هدر چسبان، منوی ثابت، نشان‌های روی تصویر، مودال‌ها و لایه‌بندی اجزا از موقعیت‌دهی و z-index استفاده کنید."],
        ".box {\n  right: 12px;\n}",
        "نتیجه: ویژگی right روی عنصر نمونه اعمال می‌شود.",
        "ایجاد stacking context‌های غیرضروری با transform یا opacity می‌تواند ترتیب z-index را پیچیده کند؛ ساختار لایه‌ها را ساده نگه دارید.",
        "css");

    add(643,
        "bottom",
        "در این درس «bottom» را بررسی می‌کنیم. ویژگی position و آفست‌ها عناصر را در جریان عادی، نسبت به والد، نسبت به viewport یا چسبان قرار می‌دهند.",
        ["bottom: مقادیر static، relative، absolute، fixed و sticky هر یک مبنای موقعیت‌دهی و مشارکت در جریان سند را تغییر می‌دهند.", "bottom: top، right، bottom، left و inset مختصات را تعیین می‌کنند و z-index و stacking context ترتیب روی‌هم‌افتادگی را کنترل می‌کنند.", "کاربرد عملی: برای هدر چسبان، منوی ثابت، نشان‌های روی تصویر، مودال‌ها و لایه‌بندی اجزا از موقعیت‌دهی و z-index استفاده کنید."],
        ".box {\n  bottom: 12px;\n}",
        "نتیجه: ویژگی bottom روی عنصر نمونه اعمال می‌شود.",
        "ایجاد stacking context‌های غیرضروری با transform یا opacity می‌تواند ترتیب z-index را پیچیده کند؛ ساختار لایه‌ها را ساده نگه دارید.",
        "css");

    add(644,
        "left",
        "در این درس «left» را بررسی می‌کنیم. ویژگی position و آفست‌ها عناصر را در جریان عادی، نسبت به والد، نسبت به viewport یا چسبان قرار می‌دهند.",
        ["left: مقادیر static، relative، absolute، fixed و sticky هر یک مبنای موقعیت‌دهی و مشارکت در جریان سند را تغییر می‌دهند.", "left: top، right، bottom، left و inset مختصات را تعیین می‌کنند و z-index و stacking context ترتیب روی‌هم‌افتادگی را کنترل می‌کنند.", "کاربرد عملی: برای هدر چسبان، منوی ثابت، نشان‌های روی تصویر، مودال‌ها و لایه‌بندی اجزا از موقعیت‌دهی و z-index استفاده کنید."],
        ".box {\n  left: 12px;\n}",
        "نتیجه: ویژگی left روی عنصر نمونه اعمال می‌شود.",
        "ایجاد stacking context‌های غیرضروری با transform یا opacity می‌تواند ترتیب z-index را پیچیده کند؛ ساختار لایه‌ها را ساده نگه دارید.",
        "css");

    add(645,
        "inset",
        "در این درس «inset» را بررسی می‌کنیم. ویژگی position و آفست‌ها عناصر را در جریان عادی، نسبت به والد، نسبت به viewport یا چسبان قرار می‌دهند.",
        ["inset: مقادیر static، relative، absolute، fixed و sticky هر یک مبنای موقعیت‌دهی و مشارکت در جریان سند را تغییر می‌دهند.", "inset: top، right، bottom، left و inset مختصات را تعیین می‌کنند و z-index و stacking context ترتیب روی‌هم‌افتادگی را کنترل می‌کنند.", "کاربرد عملی: برای هدر چسبان، منوی ثابت، نشان‌های روی تصویر، مودال‌ها و لایه‌بندی اجزا از موقعیت‌دهی و z-index استفاده کنید."],
        ".box {\n  inset: 16px auto auto 16px;\n}",
        "نتیجه: ویژگی inset روی عنصر نمونه اعمال می‌شود.",
        "ایجاد stacking context‌های غیرضروری با transform یا opacity می‌تواند ترتیب z-index را پیچیده کند؛ ساختار لایه‌ها را ساده نگه دارید.",
        "css");

    add(646,
        "inset-block",
        "در این درس «inset-block» را بررسی می‌کنیم. ویژگی position و آفست‌ها عناصر را در جریان عادی، نسبت به والد، نسبت به viewport یا چسبان قرار می‌دهند.",
        ["inset-block: مقادیر static، relative، absolute، fixed و sticky هر یک مبنای موقعیت‌دهی و مشارکت در جریان سند را تغییر می‌دهند.", "inset-block: top، right، bottom، left و inset مختصات را تعیین می‌کنند و z-index و stacking context ترتیب روی‌هم‌افتادگی را کنترل می‌کنند.", "کاربرد عملی: برای هدر چسبان، منوی ثابت، نشان‌های روی تصویر، مودال‌ها و لایه‌بندی اجزا از موقعیت‌دهی و z-index استفاده کنید."],
        ".box {\n  inset-block: 12px 24px;\n}",
        "نتیجه: ویژگی inset-block روی عنصر نمونه اعمال می‌شود.",
        "ایجاد stacking context‌های غیرضروری با transform یا opacity می‌تواند ترتیب z-index را پیچیده کند؛ ساختار لایه‌ها را ساده نگه دارید.",
        "css");

    add(647,
        "inset-inline",
        "در این درس «inset-inline» را بررسی می‌کنیم. ویژگی position و آفست‌ها عناصر را در جریان عادی، نسبت به والد، نسبت به viewport یا چسبان قرار می‌دهند.",
        ["inset-inline: مقادیر static، relative، absolute، fixed و sticky هر یک مبنای موقعیت‌دهی و مشارکت در جریان سند را تغییر می‌دهند.", "inset-inline: top، right، bottom، left و inset مختصات را تعیین می‌کنند و z-index و stacking context ترتیب روی‌هم‌افتادگی را کنترل می‌کنند.", "کاربرد عملی: برای هدر چسبان، منوی ثابت، نشان‌های روی تصویر، مودال‌ها و لایه‌بندی اجزا از موقعیت‌دهی و z-index استفاده کنید."],
        ".box {\n  inset-inline: 16px;\n}",
        "نتیجه: ویژگی inset-inline روی عنصر نمونه اعمال می‌شود.",
        "ایجاد stacking context‌های غیرضروری با transform یا opacity می‌تواند ترتیب z-index را پیچیده کند؛ ساختار لایه‌ها را ساده نگه دارید.",
        "css");

    add(648,
        "Position Offsets",
        "در این درس «Position Offsets» را بررسی می‌کنیم. ویژگی position و آفست‌ها عناصر را در جریان عادی، نسبت به والد، نسبت به viewport یا چسبان قرار می‌دهند.",
        ["Position Offsets: مقادیر static، relative، absolute، fixed و sticky هر یک مبنای موقعیت‌دهی و مشارکت در جریان سند را تغییر می‌دهند.", "Position Offsets: top، right، bottom، left و inset مختصات را تعیین می‌کنند و z-index و stacking context ترتیب روی‌هم‌افتادگی را کنترل می‌کنند.", "کاربرد عملی: برای هدر چسبان، منوی ثابت، نشان‌های روی تصویر، مودال‌ها و لایه‌بندی اجزا از موقعیت‌دهی و z-index استفاده کنید."],
        "/* Position Offsets */\n.parent {\n  position: relative;\n}\n.child {\n  position: absolute;\n  inset-block-start: 1rem;\n  inset-inline-start: 1rem;\n  z-index: 2;\n}",
        "نتیجه: Position Offsets با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ایجاد stacking context‌های غیرضروری با transform یا opacity می‌تواند ترتیب z-index را پیچیده کند؛ ساختار لایه‌ها را ساده نگه دارید.",
        "css");

    add(649,
        "Positioned Elements",
        "در این درس «Positioned Elements» را بررسی می‌کنیم. ویژگی position و آفست‌ها عناصر را در جریان عادی، نسبت به والد، نسبت به viewport یا چسبان قرار می‌دهند.",
        ["Positioned Elements: مقادیر static، relative، absolute، fixed و sticky هر یک مبنای موقعیت‌دهی و مشارکت در جریان سند را تغییر می‌دهند.", "Positioned Elements: top، right، bottom، left و inset مختصات را تعیین می‌کنند و z-index و stacking context ترتیب روی‌هم‌افتادگی را کنترل می‌کنند.", "کاربرد عملی: برای هدر چسبان، منوی ثابت، نشان‌های روی تصویر، مودال‌ها و لایه‌بندی اجزا از موقعیت‌دهی و z-index استفاده کنید."],
        "/* Positioned Elements */\n.container {\n  position: relative;\n}\n.badge {\n  position: absolute;\n  top: 0.5rem;\n  right: 0.5rem;\n  z-index: 10;\n}",
        "نتیجه: عنصر absolute نسبت به والد دارای position: relative قرار می‌گیرد.",
        "ایجاد stacking context‌های غیرضروری با transform یا opacity می‌تواند ترتیب z-index را پیچیده کند؛ ساختار لایه‌ها را ساده نگه دارید.",
        "css");

    add(650,
        "Positioning Context",
        "در این درس «Positioning Context» را بررسی می‌کنیم. ویژگی position و آفست‌ها عناصر را در جریان عادی، نسبت به والد، نسبت به viewport یا چسبان قرار می‌دهند.",
        ["Positioning Context: مقادیر static، relative، absolute، fixed و sticky هر یک مبنای موقعیت‌دهی و مشارکت در جریان سند را تغییر می‌دهند.", "Positioning Context: top، right، bottom، left و inset مختصات را تعیین می‌کنند و z-index و stacking context ترتیب روی‌هم‌افتادگی را کنترل می‌کنند.", "کاربرد عملی: برای هدر چسبان، منوی ثابت، نشان‌های روی تصویر، مودال‌ها و لایه‌بندی اجزا از موقعیت‌دهی و z-index استفاده کنید."],
        "/* Positioning Context */\n.container {\n  position: relative;\n}\n.badge {\n  position: absolute;\n  top: 0.5rem;\n  right: 0.5rem;\n  z-index: 10;\n}",
        "نتیجه: عنصر absolute نسبت به والد دارای position: relative قرار می‌گیرد.",
        "ایجاد stacking context‌های غیرضروری با transform یا opacity می‌تواند ترتیب z-index را پیچیده کند؛ ساختار لایه‌ها را ساده نگه دارید.",
        "css");

    add(651,
        "z-index",
        "در این درس «z-index» را بررسی می‌کنیم. ویژگی position و آفست‌ها عناصر را در جریان عادی، نسبت به والد، نسبت به viewport یا چسبان قرار می‌دهند.",
        ["z-index: مقادیر static، relative، absolute، fixed و sticky هر یک مبنای موقعیت‌دهی و مشارکت در جریان سند را تغییر می‌دهند.", "z-index: top، right، bottom، left و inset مختصات را تعیین می‌کنند و z-index و stacking context ترتیب روی‌هم‌افتادگی را کنترل می‌کنند.", "کاربرد عملی: برای هدر چسبان، منوی ثابت، نشان‌های روی تصویر، مودال‌ها و لایه‌بندی اجزا از موقعیت‌دهی و z-index استفاده کنید."],
        ".box {\n  z-index: 10;\n}",
        "نتیجه: ویژگی z-index روی عنصر نمونه اعمال می‌شود.",
        "ایجاد stacking context‌های غیرضروری با transform یا opacity می‌تواند ترتیب z-index را پیچیده کند؛ ساختار لایه‌ها را ساده نگه دارید.",
        "css");

    add(652,
        "Stacking Order",
        "در این درس «Stacking Order» را بررسی می‌کنیم. ویژگی position و آفست‌ها عناصر را در جریان عادی، نسبت به والد، نسبت به viewport یا چسبان قرار می‌دهند.",
        ["Stacking Order: مقادیر static، relative، absolute، fixed و sticky هر یک مبنای موقعیت‌دهی و مشارکت در جریان سند را تغییر می‌دهند.", "Stacking Order: top، right، bottom، left و inset مختصات را تعیین می‌کنند و z-index و stacking context ترتیب روی‌هم‌افتادگی را کنترل می‌کنند.", "کاربرد عملی: برای هدر چسبان، منوی ثابت، نشان‌های روی تصویر، مودال‌ها و لایه‌بندی اجزا از موقعیت‌دهی و z-index استفاده کنید."],
        "/* Stacking Order */\n.parent {\n  position: relative;\n}\n.child {\n  position: absolute;\n  inset-block-start: 1rem;\n  inset-inline-start: 1rem;\n  z-index: 2;\n}",
        "نتیجه: Stacking Order با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ایجاد stacking context‌های غیرضروری با transform یا opacity می‌تواند ترتیب z-index را پیچیده کند؛ ساختار لایه‌ها را ساده نگه دارید.",
        "css");

    add(653,
        "Stacking Context",
        "در این درس «Stacking Context» را بررسی می‌کنیم. ویژگی position و آفست‌ها عناصر را در جریان عادی، نسبت به والد، نسبت به viewport یا چسبان قرار می‌دهند.",
        ["Stacking Context: مقادیر static، relative، absolute، fixed و sticky هر یک مبنای موقعیت‌دهی و مشارکت در جریان سند را تغییر می‌دهند.", "Stacking Context: top، right، bottom، left و inset مختصات را تعیین می‌کنند و z-index و stacking context ترتیب روی‌هم‌افتادگی را کنترل می‌کنند.", "کاربرد عملی: برای هدر چسبان، منوی ثابت، نشان‌های روی تصویر، مودال‌ها و لایه‌بندی اجزا از موقعیت‌دهی و z-index استفاده کنید."],
        "/* Stacking Context */\n.parent {\n  position: relative;\n}\n.child {\n  position: absolute;\n  inset-block-start: 1rem;\n  inset-inline-start: 1rem;\n  z-index: 2;\n}",
        "نتیجه: Stacking Context با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ایجاد stacking context‌های غیرضروری با transform یا opacity می‌تواند ترتیب z-index را پیچیده کند؛ ساختار لایه‌ها را ساده نگه دارید.",
        "css");

    add(654,
        "Creating Stacking Contexts",
        "در این درس «Creating Stacking Contexts» را بررسی می‌کنیم. ویژگی position و آفست‌ها عناصر را در جریان عادی، نسبت به والد، نسبت به viewport یا چسبان قرار می‌دهند.",
        ["Creating Stacking Contexts: مقادیر static، relative، absolute، fixed و sticky هر یک مبنای موقعیت‌دهی و مشارکت در جریان سند را تغییر می‌دهند.", "Creating Stacking Contexts: top، right، bottom، left و inset مختصات را تعیین می‌کنند و z-index و stacking context ترتیب روی‌هم‌افتادگی را کنترل می‌کنند.", "کاربرد عملی: برای هدر چسبان، منوی ثابت، نشان‌های روی تصویر، مودال‌ها و لایه‌بندی اجزا از موقعیت‌دهی و z-index استفاده کنید."],
        "/* Creating Stacking Contexts */\n.parent {\n  position: relative;\n}\n.child {\n  position: absolute;\n  inset-block-start: 1rem;\n  inset-inline-start: 1rem;\n  z-index: 2;\n}",
        "نتیجه: Creating Stacking Contexts با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ایجاد stacking context‌های غیرضروری با transform یا opacity می‌تواند ترتیب z-index را پیچیده کند؛ ساختار لایه‌ها را ساده نگه دارید.",
        "css");

    add(655,
        "Nested Stacking Contexts",
        "در این درس «Nested Stacking Contexts» را بررسی می‌کنیم. ویژگی position و آفست‌ها عناصر را در جریان عادی، نسبت به والد، نسبت به viewport یا چسبان قرار می‌دهند.",
        ["Nested Stacking Contexts: مقادیر static، relative، absolute، fixed و sticky هر یک مبنای موقعیت‌دهی و مشارکت در جریان سند را تغییر می‌دهند.", "Nested Stacking Contexts: top، right، bottom، left و inset مختصات را تعیین می‌کنند و z-index و stacking context ترتیب روی‌هم‌افتادگی را کنترل می‌کنند.", "کاربرد عملی: برای هدر چسبان، منوی ثابت، نشان‌های روی تصویر، مودال‌ها و لایه‌بندی اجزا از موقعیت‌دهی و z-index استفاده کنید."],
        "/* Nested Stacking Contexts */\n.parent {\n  position: relative;\n}\n.child {\n  position: absolute;\n  inset-block-start: 1rem;\n  inset-inline-start: 1rem;\n  z-index: 2;\n}",
        "نتیجه: Nested Stacking Contexts با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ایجاد stacking context‌های غیرضروری با transform یا opacity می‌تواند ترتیب z-index را پیچیده کند؛ ساختار لایه‌ها را ساده نگه دارید.",
        "css");

    add(656,
        "Paint Order",
        "در این درس «Paint Order» را بررسی می‌کنیم. ویژگی position و آفست‌ها عناصر را در جریان عادی، نسبت به والد، نسبت به viewport یا چسبان قرار می‌دهند.",
        ["Paint Order: مقادیر static، relative، absolute، fixed و sticky هر یک مبنای موقعیت‌دهی و مشارکت در جریان سند را تغییر می‌دهند.", "Paint Order: top، right، bottom، left و inset مختصات را تعیین می‌کنند و z-index و stacking context ترتیب روی‌هم‌افتادگی را کنترل می‌کنند.", "کاربرد عملی: برای هدر چسبان، منوی ثابت، نشان‌های روی تصویر، مودال‌ها و لایه‌بندی اجزا از موقعیت‌دهی و z-index استفاده کنید."],
        "/* Paint Order */\n.container {\n  position: relative;\n}\n.badge {\n  position: absolute;\n  top: 0.5rem;\n  right: 0.5rem;\n  z-index: 10;\n}",
        "نتیجه: عنصر absolute نسبت به والد دارای position: relative قرار می‌گیرد.",
        "ایجاد stacking context‌های غیرضروری با transform یا opacity می‌تواند ترتیب z-index را پیچیده کند؛ ساختار لایه‌ها را ساده نگه دارید.",
        "css");

    add(657,
        "Positioning Best Practices",
        "در این درس «Positioning Best Practices» را بررسی می‌کنیم. ویژگی position و آفست‌ها عناصر را در جریان عادی، نسبت به والد، نسبت به viewport یا چسبان قرار می‌دهند.",
        ["Positioning Best Practices: مقادیر static، relative، absolute، fixed و sticky هر یک مبنای موقعیت‌دهی و مشارکت در جریان سند را تغییر می‌دهند.", "Positioning Best Practices: top، right، bottom، left و inset مختصات را تعیین می‌کنند و z-index و stacking context ترتیب روی‌هم‌افتادگی را کنترل می‌کنند.", "کاربرد عملی: برای هدر چسبان، منوی ثابت، نشان‌های روی تصویر، مودال‌ها و لایه‌بندی اجزا از موقعیت‌دهی و z-index استفاده کنید."],
        "/* Positioning Best Practices */\n.container {\n  position: relative;\n}\n.badge {\n  position: absolute;\n  top: 0.5rem;\n  right: 0.5rem;\n  z-index: 10;\n}",
        "نتیجه: عنصر absolute نسبت به والد دارای position: relative قرار می‌گیرد.",
        "ایجاد stacking context‌های غیرضروری با transform یا opacity می‌تواند ترتیب z-index را پیچیده کند؛ ساختار لایه‌ها را ساده نگه دارید.",
        "css");

})();
