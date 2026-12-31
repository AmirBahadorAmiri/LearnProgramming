(function () {
    const add = xmlGroup("26. DOM Manipulation and Serialization");

    add(473,
        "Changing XML Nodes",
        "Changing XML Nodes: DOM امکان تغییر مقادیر و ویژگی‌ها، ساخت و حذف گره‌ها و سریال‌سازی سند XML را فراهم می‌کند.",
        ["Changing XML Nodes: setAttribute/removeAttribute، createElement/createElementNS/createTextNode/createAttribute و appendChild/insertBefore/removeChild/replaceChild ساختار درخت را تغییر می‌دهند.", "Changing XML Nodes: cloneNode، importNode، adoptNode و normalize گره‌ها را کپی، منتقل یا نرمال می‌کنند و XMLSerializer درخت را به متن XML برمی‌گرداند.", "این درس بخشی از «26. DOM Manipulation and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note><message>Old</message></note>', 'application/xml');\ndoc.getElementsByTagName('message')[0].textContent = 'New';\nconsole.log(new XMLSerializer().serializeToString(doc));",
        "<note><message>New</message></note>",
        "پس از تغییر گره‌ها، null بودن نتایج جستجو را بررسی کن و برای اسناد namespaceدار createElementNS را به کار ببر. (تمرین «Changing XML Nodes» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(474,
        "Changing Element Values",
        "Changing Element Values: DOM امکان تغییر مقادیر و ویژگی‌ها، ساخت و حذف گره‌ها و سریال‌سازی سند XML را فراهم می‌کند.",
        ["Changing Element Values: setAttribute/removeAttribute، createElement/createElementNS/createTextNode/createAttribute و appendChild/insertBefore/removeChild/replaceChild ساختار درخت را تغییر می‌دهند.", "Changing Element Values: cloneNode، importNode، adoptNode و normalize گره‌ها را کپی، منتقل یا نرمال می‌کنند و XMLSerializer درخت را به متن XML برمی‌گرداند.", "این درس بخشی از «26. DOM Manipulation and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<price>10</price>', 'application/xml');\ndoc.documentElement.textContent = '25';\nconsole.log(doc.documentElement.textContent);",
        "25",
        "پس از تغییر گره‌ها، null بودن نتایج جستجو را بررسی کن و برای اسناد namespaceدار createElementNS را به کار ببر. (تمرین «Changing Element Values» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(475,
        "Changing Attribute Values",
        "Changing Attribute Values: DOM امکان تغییر مقادیر و ویژگی‌ها، ساخت و حذف گره‌ها و سریال‌سازی سند XML را فراهم می‌کند.",
        ["Changing Attribute Values: setAttribute/removeAttribute، createElement/createElementNS/createTextNode/createAttribute و appendChild/insertBefore/removeChild/replaceChild ساختار درخت را تغییر می‌دهند.", "Changing Attribute Values: cloneNode، importNode، adoptNode و normalize گره‌ها را کپی، منتقل یا نرمال می‌کنند و XMLSerializer درخت را به متن XML برمی‌گرداند.", "این درس بخشی از «26. DOM Manipulation and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note lang=\"en\" />', 'application/xml');\nconst note = doc.documentElement;\nnote.setAttribute('lang', 'fa');\nnote.removeAttribute('draft');\nconsole.log(note.getAttribute('lang'), note.hasAttribute('draft'));",
        "fa false",
        "پس از تغییر گره‌ها، null بودن نتایج جستجو را بررسی کن و برای اسناد namespaceدار createElementNS را به کار ببر. (تمرین «Changing Attribute Values» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(476,
        "setAttribute()",
        "setAttribute(): DOM امکان تغییر مقادیر و ویژگی‌ها، ساخت و حذف گره‌ها و سریال‌سازی سند XML را فراهم می‌کند.",
        ["setAttribute(): setAttribute/removeAttribute، createElement/createElementNS/createTextNode/createAttribute و appendChild/insertBefore/removeChild/replaceChild ساختار درخت را تغییر می‌دهند.", "setAttribute(): cloneNode، importNode، adoptNode و normalize گره‌ها را کپی، منتقل یا نرمال می‌کنند و XMLSerializer درخت را به متن XML برمی‌گرداند.", "این درس بخشی از «26. DOM Manipulation and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note lang=\"en\" />', 'application/xml');\nconst note = doc.documentElement;\nnote.setAttribute('lang', 'fa');\nnote.removeAttribute('draft');\nconsole.log(note.getAttribute('lang'), note.hasAttribute('draft'));",
        "fa false",
        "پس از تغییر گره‌ها، null بودن نتایج جستجو را بررسی کن و برای اسناد namespaceدار createElementNS را به کار ببر. (تمرین «setAttribute()» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(477,
        "removeAttribute()",
        "removeAttribute(): DOM امکان تغییر مقادیر و ویژگی‌ها، ساخت و حذف گره‌ها و سریال‌سازی سند XML را فراهم می‌کند.",
        ["removeAttribute(): setAttribute/removeAttribute، createElement/createElementNS/createTextNode/createAttribute و appendChild/insertBefore/removeChild/replaceChild ساختار درخت را تغییر می‌دهند.", "removeAttribute(): cloneNode، importNode، adoptNode و normalize گره‌ها را کپی، منتقل یا نرمال می‌کنند و XMLSerializer درخت را به متن XML برمی‌گرداند.", "این درس بخشی از «26. DOM Manipulation and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note lang=\"en\" />', 'application/xml');\nconst note = doc.documentElement;\nnote.setAttribute('lang', 'fa');\nnote.removeAttribute('draft');\nconsole.log(note.getAttribute('lang'), note.hasAttribute('draft'));",
        "fa false",
        "پس از تغییر گره‌ها، null بودن نتایج جستجو را بررسی کن و برای اسناد namespaceدار createElementNS را به کار ببر. (تمرین «removeAttribute()» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(478,
        "setAttributeNode()",
        "setAttributeNode(): DOM امکان تغییر مقادیر و ویژگی‌ها، ساخت و حذف گره‌ها و سریال‌سازی سند XML را فراهم می‌کند.",
        ["setAttributeNode(): setAttribute/removeAttribute، createElement/createElementNS/createTextNode/createAttribute و appendChild/insertBefore/removeChild/replaceChild ساختار درخت را تغییر می‌دهند.", "setAttributeNode(): cloneNode، importNode، adoptNode و normalize گره‌ها را کپی، منتقل یا نرمال می‌کنند و XMLSerializer درخت را به متن XML برمی‌گرداند.", "این درس بخشی از «26. DOM Manipulation and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note />', 'application/xml');\nconst el = doc.documentElement;\nconst attr = doc.createAttribute('lang');\nattr.value = 'fa';\nel.setAttributeNode(attr);\nconsole.log(el.getAttribute('lang'));",
        "fa",
        "پس از تغییر گره‌ها، null بودن نتایج جستجو را بررسی کن و برای اسناد namespaceدار createElementNS را به کار ببر. (تمرین «setAttributeNode()» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(479,
        "Creating Elements",
        "Creating Elements: DOM امکان تغییر مقادیر و ویژگی‌ها، ساخت و حذف گره‌ها و سریال‌سازی سند XML را فراهم می‌کند.",
        ["Creating Elements: setAttribute/removeAttribute، createElement/createElementNS/createTextNode/createAttribute و appendChild/insertBefore/removeChild/replaceChild ساختار درخت را تغییر می‌دهند.", "Creating Elements: cloneNode، importNode، adoptNode و normalize گره‌ها را کپی، منتقل یا نرمال می‌کنند و XMLSerializer درخت را به متن XML برمی‌گرداند.", "این درس بخشی از «26. DOM Manipulation and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note />', 'application/xml');\nconst item = doc.createElement('item');\nitem.textContent = 'New';\ndoc.documentElement.appendChild(item);\nconsole.log(new XMLSerializer().serializeToString(doc));",
        "<note><item>New</item></note>",
        "پس از تغییر گره‌ها، null بودن نتایج جستجو را بررسی کن و برای اسناد namespaceدار createElementNS را به کار ببر. (تمرین «Creating Elements» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(480,
        "createElement()",
        "createElement(): DOM امکان تغییر مقادیر و ویژگی‌ها، ساخت و حذف گره‌ها و سریال‌سازی سند XML را فراهم می‌کند.",
        ["createElement(): setAttribute/removeAttribute، createElement/createElementNS/createTextNode/createAttribute و appendChild/insertBefore/removeChild/replaceChild ساختار درخت را تغییر می‌دهند.", "createElement(): cloneNode، importNode، adoptNode و normalize گره‌ها را کپی، منتقل یا نرمال می‌کنند و XMLSerializer درخت را به متن XML برمی‌گرداند.", "این درس بخشی از «26. DOM Manipulation and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note />', 'application/xml');\nconst item = doc.createElement('item');\nitem.textContent = 'New';\ndoc.documentElement.appendChild(item);\nconsole.log(new XMLSerializer().serializeToString(doc));",
        "<note><item>New</item></note>",
        "پس از تغییر گره‌ها، null بودن نتایج جستجو را بررسی کن و برای اسناد namespaceدار createElementNS را به کار ببر. (تمرین «createElement()» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(481,
        "createElementNS()",
        "createElementNS(): DOM امکان تغییر مقادیر و ویژگی‌ها، ساخت و حذف گره‌ها و سریال‌سازی سند XML را فراهم می‌کند.",
        ["createElementNS(): setAttribute/removeAttribute، createElement/createElementNS/createTextNode/createAttribute و appendChild/insertBefore/removeChild/replaceChild ساختار درخت را تغییر می‌دهند.", "createElementNS(): cloneNode، importNode، adoptNode و normalize گره‌ها را کپی، منتقل یا نرمال می‌کنند و XMLSerializer درخت را به متن XML برمی‌گرداند.", "این درس بخشی از «26. DOM Manipulation and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<root xmlns:x=\"urn:x\" />', 'application/xml');\nconst item = doc.createElementNS('urn:x', 'x:item');\nitem.textContent = 'Hi';\ndoc.documentElement.appendChild(item);\nconsole.log(item.localName, item.namespaceURI);",
        "item urn:x",
        "پس از تغییر گره‌ها، null بودن نتایج جستجو را بررسی کن و برای اسناد namespaceدار createElementNS را به کار ببر. (تمرین «createElementNS()» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(482,
        "Creating Text Nodes",
        "Creating Text Nodes: DOM امکان تغییر مقادیر و ویژگی‌ها، ساخت و حذف گره‌ها و سریال‌سازی سند XML را فراهم می‌کند.",
        ["Creating Text Nodes: setAttribute/removeAttribute، createElement/createElementNS/createTextNode/createAttribute و appendChild/insertBefore/removeChild/replaceChild ساختار درخت را تغییر می‌دهند.", "Creating Text Nodes: cloneNode، importNode، adoptNode و normalize گره‌ها را کپی، منتقل یا نرمال می‌کنند و XMLSerializer درخت را به متن XML برمی‌گرداند.", "این درس بخشی از «26. DOM Manipulation and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note />', 'application/xml');\nconst text = doc.createTextNode('Hello');\ndoc.documentElement.appendChild(text);\nconsole.log(doc.documentElement.textContent);",
        "Hello",
        "پس از تغییر گره‌ها، null بودن نتایج جستجو را بررسی کن و برای اسناد namespaceدار createElementNS را به کار ببر. (تمرین «Creating Text Nodes» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(483,
        "createTextNode()",
        "createTextNode(): DOM امکان تغییر مقادیر و ویژگی‌ها، ساخت و حذف گره‌ها و سریال‌سازی سند XML را فراهم می‌کند.",
        ["createTextNode(): setAttribute/removeAttribute، createElement/createElementNS/createTextNode/createAttribute و appendChild/insertBefore/removeChild/replaceChild ساختار درخت را تغییر می‌دهند.", "createTextNode(): cloneNode، importNode، adoptNode و normalize گره‌ها را کپی، منتقل یا نرمال می‌کنند و XMLSerializer درخت را به متن XML برمی‌گرداند.", "این درس بخشی از «26. DOM Manipulation and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note />', 'application/xml');\nconst text = doc.createTextNode('Hello');\ndoc.documentElement.appendChild(text);\nconsole.log(doc.documentElement.textContent);",
        "Hello",
        "پس از تغییر گره‌ها، null بودن نتایج جستجو را بررسی کن و برای اسناد namespaceدار createElementNS را به کار ببر. (تمرین «createTextNode()» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(484,
        "Creating Attributes",
        "Creating Attributes: DOM امکان تغییر مقادیر و ویژگی‌ها، ساخت و حذف گره‌ها و سریال‌سازی سند XML را فراهم می‌کند.",
        ["Creating Attributes: setAttribute/removeAttribute، createElement/createElementNS/createTextNode/createAttribute و appendChild/insertBefore/removeChild/replaceChild ساختار درخت را تغییر می‌دهند.", "Creating Attributes: cloneNode، importNode، adoptNode و normalize گره‌ها را کپی، منتقل یا نرمال می‌کنند و XMLSerializer درخت را به متن XML برمی‌گرداند.", "این درس بخشی از «26. DOM Manipulation and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note />', 'application/xml');\nconst attr = doc.createAttribute('id');\nattr.value = 'n1';\ndoc.documentElement.setAttributeNode(attr);\nconsole.log(doc.documentElement.getAttribute('id'));",
        "n1",
        "پس از تغییر گره‌ها، null بودن نتایج جستجو را بررسی کن و برای اسناد namespaceدار createElementNS را به کار ببر. (تمرین «Creating Attributes» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(485,
        "createAttribute()",
        "createAttribute(): DOM امکان تغییر مقادیر و ویژگی‌ها، ساخت و حذف گره‌ها و سریال‌سازی سند XML را فراهم می‌کند.",
        ["createAttribute(): setAttribute/removeAttribute، createElement/createElementNS/createTextNode/createAttribute و appendChild/insertBefore/removeChild/replaceChild ساختار درخت را تغییر می‌دهند.", "createAttribute(): cloneNode، importNode، adoptNode و normalize گره‌ها را کپی، منتقل یا نرمال می‌کنند و XMLSerializer درخت را به متن XML برمی‌گرداند.", "این درس بخشی از «26. DOM Manipulation and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note />', 'application/xml');\nconst attr = doc.createAttribute('id');\nattr.value = 'n1';\ndoc.documentElement.setAttributeNode(attr);\nconsole.log(doc.documentElement.getAttribute('id'));",
        "n1",
        "پس از تغییر گره‌ها، null بودن نتایج جستجو را بررسی کن و برای اسناد namespaceدار createElementNS را به کار ببر. (تمرین «createAttribute()» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(486,
        "appendChild()",
        "appendChild(): DOM امکان تغییر مقادیر و ویژگی‌ها، ساخت و حذف گره‌ها و سریال‌سازی سند XML را فراهم می‌کند.",
        ["appendChild(): setAttribute/removeAttribute، createElement/createElementNS/createTextNode/createAttribute و appendChild/insertBefore/removeChild/replaceChild ساختار درخت را تغییر می‌دهند.", "appendChild(): cloneNode، importNode، adoptNode و normalize گره‌ها را کپی، منتقل یا نرمال می‌کنند و XMLSerializer درخت را به متن XML برمی‌گرداند.", "این درس بخشی از «26. DOM Manipulation and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<list />', 'application/xml');\nconst item = doc.createElement('item');\nitem.textContent = 'A';\ndoc.documentElement.appendChild(item);\nconsole.log(doc.documentElement.children.length);",
        "1",
        "پس از تغییر گره‌ها، null بودن نتایج جستجو را بررسی کن و برای اسناد namespaceدار createElementNS را به کار ببر. (تمرین «appendChild()» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(487,
        "insertBefore()",
        "insertBefore(): DOM امکان تغییر مقادیر و ویژگی‌ها، ساخت و حذف گره‌ها و سریال‌سازی سند XML را فراهم می‌کند.",
        ["insertBefore(): setAttribute/removeAttribute، createElement/createElementNS/createTextNode/createAttribute و appendChild/insertBefore/removeChild/replaceChild ساختار درخت را تغییر می‌دهند.", "insertBefore(): cloneNode، importNode، adoptNode و normalize گره‌ها را کپی، منتقل یا نرمال می‌کنند و XMLSerializer درخت را به متن XML برمی‌گرداند.", "این درس بخشی از «26. DOM Manipulation and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<list><item>B</item></list>', 'application/xml');\nconst root = doc.documentElement;\nconst a = doc.createElement('item');\na.textContent = 'A';\nroot.insertBefore(a, root.firstChild);\nconsole.log([...root.children].map(el => el.textContent).join(','));",
        "A,B",
        "پس از تغییر گره‌ها، null بودن نتایج جستجو را بررسی کن و برای اسناد namespaceدار createElementNS را به کار ببر. (تمرین «insertBefore()» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(488,
        "removeChild()",
        "removeChild(): DOM امکان تغییر مقادیر و ویژگی‌ها، ساخت و حذف گره‌ها و سریال‌سازی سند XML را فراهم می‌کند.",
        ["removeChild(): setAttribute/removeAttribute، createElement/createElementNS/createTextNode/createAttribute و appendChild/insertBefore/removeChild/replaceChild ساختار درخت را تغییر می‌دهند.", "removeChild(): cloneNode، importNode، adoptNode و normalize گره‌ها را کپی، منتقل یا نرمال می‌کنند و XMLSerializer درخت را به متن XML برمی‌گرداند.", "این درس بخشی از «26. DOM Manipulation and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<list><item>A</item><item>B</item></list>', 'application/xml');\nconst root = doc.documentElement;\nroot.removeChild(root.firstChild);\nconsole.log(root.children.length);",
        "1",
        "پس از تغییر گره‌ها، null بودن نتایج جستجو را بررسی کن و برای اسناد namespaceدار createElementNS را به کار ببر. (تمرین «removeChild()» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(489,
        "replaceChild()",
        "replaceChild(): DOM امکان تغییر مقادیر و ویژگی‌ها، ساخت و حذف گره‌ها و سریال‌سازی سند XML را فراهم می‌کند.",
        ["replaceChild(): setAttribute/removeAttribute، createElement/createElementNS/createTextNode/createAttribute و appendChild/insertBefore/removeChild/replaceChild ساختار درخت را تغییر می‌دهند.", "replaceChild(): cloneNode، importNode، adoptNode و normalize گره‌ها را کپی، منتقل یا نرمال می‌کنند و XMLSerializer درخت را به متن XML برمی‌گرداند.", "این درس بخشی از «26. DOM Manipulation and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<list><item>A</item></list>', 'application/xml');\nconst root = doc.documentElement;\nconst b = doc.createElement('item');\nb.textContent = 'B';\nroot.replaceChild(b, root.firstChild);\nconsole.log(root.firstChild.textContent);",
        "B",
        "پس از تغییر گره‌ها، null بودن نتایج جستجو را بررسی کن و برای اسناد namespaceدار createElementNS را به کار ببر. (تمرین «replaceChild()» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(490,
        "cloneNode()",
        "cloneNode(): DOM امکان تغییر مقادیر و ویژگی‌ها، ساخت و حذف گره‌ها و سریال‌سازی سند XML را فراهم می‌کند.",
        ["cloneNode(): setAttribute/removeAttribute، createElement/createElementNS/createTextNode/createAttribute و appendChild/insertBefore/removeChild/replaceChild ساختار درخت را تغییر می‌دهند.", "cloneNode(): cloneNode، importNode، adoptNode و normalize گره‌ها را کپی، منتقل یا نرمال می‌کنند و XMLSerializer درخت را به متن XML برمی‌گرداند.", "این درس بخشی از «26. DOM Manipulation and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<item id=\"1\">A</item>', 'application/xml');\nconst clone = doc.documentElement.cloneNode(true);\nclone.setAttribute('id', '2');\nconsole.log(clone.getAttribute('id'), clone.textContent);",
        "2 A",
        "پس از تغییر گره‌ها، null بودن نتایج جستجو را بررسی کن و برای اسناد namespaceدار createElementNS را به کار ببر. (تمرین «cloneNode()» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(491,
        "importNode()",
        "importNode(): DOM امکان تغییر مقادیر و ویژگی‌ها، ساخت و حذف گره‌ها و سریال‌سازی سند XML را فراهم می‌کند.",
        ["importNode(): setAttribute/removeAttribute، createElement/createElementNS/createTextNode/createAttribute و appendChild/insertBefore/removeChild/replaceChild ساختار درخت را تغییر می‌دهند.", "importNode(): cloneNode، importNode، adoptNode و normalize گره‌ها را کپی، منتقل یا نرمال می‌کنند و XMLSerializer درخت را به متن XML برمی‌گرداند.", "این درس بخشی از «26. DOM Manipulation and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const source = new DOMParser().parseFromString('<item>A</item>', 'application/xml');\nconst target = new DOMParser().parseFromString('<list />', 'application/xml');\nconst imported = target.importNode(source.documentElement, true);\ntarget.documentElement.appendChild(imported);\nconsole.log(target.documentElement.textContent);",
        "A",
        "پس از تغییر گره‌ها، null بودن نتایج جستجو را بررسی کن و برای اسناد namespaceدار createElementNS را به کار ببر. (تمرین «importNode()» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(492,
        "adoptNode()",
        "adoptNode(): DOM امکان تغییر مقادیر و ویژگی‌ها، ساخت و حذف گره‌ها و سریال‌سازی سند XML را فراهم می‌کند.",
        ["adoptNode(): setAttribute/removeAttribute، createElement/createElementNS/createTextNode/createAttribute و appendChild/insertBefore/removeChild/replaceChild ساختار درخت را تغییر می‌دهند.", "adoptNode(): cloneNode، importNode، adoptNode و normalize گره‌ها را کپی، منتقل یا نرمال می‌کنند و XMLSerializer درخت را به متن XML برمی‌گرداند.", "این درس بخشی از «26. DOM Manipulation and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const source = new DOMParser().parseFromString('<item>A</item>', 'application/xml');\nconst target = new DOMParser().parseFromString('<list />', 'application/xml');\nconst adopted = target.adoptNode(source.documentElement);\ntarget.documentElement.appendChild(adopted);\nconsole.log(target.documentElement.textContent);",
        "A",
        "پس از تغییر گره‌ها، null بودن نتایج جستجو را بررسی کن و برای اسناد namespaceدار createElementNS را به کار ببر. (تمرین «adoptNode()» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(493,
        "normalize()",
        "normalize(): DOM امکان تغییر مقادیر و ویژگی‌ها، ساخت و حذف گره‌ها و سریال‌سازی سند XML را فراهم می‌کند.",
        ["normalize(): setAttribute/removeAttribute، createElement/createElementNS/createTextNode/createAttribute و appendChild/insertBefore/removeChild/replaceChild ساختار درخت را تغییر می‌دهند.", "normalize(): cloneNode، importNode، adoptNode و normalize گره‌ها را کپی، منتقل یا نرمال می‌کنند و XMLSerializer درخت را به متن XML برمی‌گرداند.", "این درس بخشی از «26. DOM Manipulation and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note />', 'application/xml');\nconst root = doc.documentElement;\nroot.appendChild(doc.createTextNode('Hello '));\nroot.appendChild(doc.createTextNode('XML'));\nroot.normalize();\nconsole.log(root.childNodes.length, root.textContent);",
        "1 Hello XML",
        "پس از تغییر گره‌ها، null بودن نتایج جستجو را بررسی کن و برای اسناد namespaceدار createElementNS را به کار ببر. (تمرین «normalize()» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(494,
        "DOM Serialization",
        "DOM Serialization: DOM امکان تغییر مقادیر و ویژگی‌ها، ساخت و حذف گره‌ها و سریال‌سازی سند XML را فراهم می‌کند.",
        ["DOM Serialization: setAttribute/removeAttribute، createElement/createElementNS/createTextNode/createAttribute و appendChild/insertBefore/removeChild/replaceChild ساختار درخت را تغییر می‌دهند.", "DOM Serialization: cloneNode، importNode، adoptNode و normalize گره‌ها را کپی، منتقل یا نرمال می‌کنند و XMLSerializer درخت را به متن XML برمی‌گرداند.", "این درس بخشی از «26. DOM Manipulation and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note><message>Hi</message></note>', 'application/xml');\nconsole.log(new XMLSerializer().serializeToString(doc));",
        "<note><message>Hi</message></note>",
        "پس از تغییر گره‌ها، null بودن نتایج جستجو را بررسی کن و برای اسناد namespaceدار createElementNS را به کار ببر. (تمرین «DOM Serialization» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(495,
        "XMLSerializer",
        "XMLSerializer: DOM امکان تغییر مقادیر و ویژگی‌ها، ساخت و حذف گره‌ها و سریال‌سازی سند XML را فراهم می‌کند.",
        ["XMLSerializer: setAttribute/removeAttribute، createElement/createElementNS/createTextNode/createAttribute و appendChild/insertBefore/removeChild/replaceChild ساختار درخت را تغییر می‌دهند.", "XMLSerializer: cloneNode، importNode، adoptNode و normalize گره‌ها را کپی، منتقل یا نرمال می‌کنند و XMLSerializer درخت را به متن XML برمی‌گرداند.", "این درس بخشی از «26. DOM Manipulation and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note id=\"1\" />', 'application/xml');\nconst xml = new XMLSerializer().serializeToString(doc);\nconsole.log(xml);",
        "<note id=\"1\"/>",
        "پس از تغییر گره‌ها، null بودن نتایج جستجو را بررسی کن و برای اسناد namespaceدار createElementNS را به کار ببر. (تمرین «XMLSerializer» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

})();
