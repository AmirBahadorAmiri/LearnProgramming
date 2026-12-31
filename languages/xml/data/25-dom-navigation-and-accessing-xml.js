(function () {
    const add = xmlGroup("25. DOM Navigation and Accessing XML");

    add(452,
        "Accessing XML DOM Nodes",
        "Accessing XML DOM Nodes: DOM روش‌های متعددی برای یافتن گره‌ها، پیمایش روابط و خواندن نام، نوع و مقدار آن‌ها دارد.",
        ["Accessing XML DOM Nodes: getElementsByTagName، getElementsByTagNameNS، getElementById و getAttribute دسترسی مستقیم به عناصر و ویژگی‌ها را فراهم می‌کنند.", "Accessing XML DOM Nodes: childNodes، parentNode، siblingها، children، nodeName/nodeType/nodeValue/textContent و namespaceURI پیمایش دقیق درخت را ممکن می‌کنند.", "این درس بخشی از «25. DOM Navigation and Accessing XML» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<library><book>XML</book></library>', 'application/xml');\nconsole.log(doc.getElementsByTagName('book')[0].textContent);",
        "XML",
        "در اسناد namespaceدار به‌جای نام ساده از متدهای namespace-aware و localName استفاده کن. (تمرین «Accessing XML DOM Nodes» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(453,
        "getElementsByTagName()",
        "getElementsByTagName(): DOM روش‌های متعددی برای یافتن گره‌ها، پیمایش روابط و خواندن نام، نوع و مقدار آن‌ها دارد.",
        ["getElementsByTagName(): getElementsByTagName، getElementsByTagNameNS، getElementById و getAttribute دسترسی مستقیم به عناصر و ویژگی‌ها را فراهم می‌کنند.", "getElementsByTagName(): childNodes، parentNode، siblingها، children، nodeName/nodeType/nodeValue/textContent و namespaceURI پیمایش دقیق درخت را ممکن می‌کنند.", "این درس بخشی از «25. DOM Navigation and Accessing XML» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<list><item>A</item><item>B</item></list>', 'application/xml');\nconsole.log(doc.getElementsByTagName('item').length);",
        "2",
        "در اسناد namespaceدار به‌جای نام ساده از متدهای namespace-aware و localName استفاده کن. (تمرین «getElementsByTagName()» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(454,
        "getElementsByTagNameNS()",
        "getElementsByTagNameNS(): DOM روش‌های متعددی برای یافتن گره‌ها، پیمایش روابط و خواندن نام، نوع و مقدار آن‌ها دارد.",
        ["getElementsByTagNameNS(): getElementsByTagName، getElementsByTagNameNS، getElementById و getAttribute دسترسی مستقیم به عناصر و ویژگی‌ها را فراهم می‌کنند.", "getElementsByTagNameNS(): childNodes، parentNode، siblingها، children، nodeName/nodeType/nodeValue/textContent و namespaceURI پیمایش دقیق درخت را ممکن می‌کنند.", "این درس بخشی از «25. DOM Navigation and Accessing XML» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<x:list xmlns:x=\"urn:x\"><x:item>A</x:item></x:list>', 'application/xml');\nconsole.log(doc.getElementsByTagNameNS('urn:x', 'item').length);",
        "1",
        "در اسناد namespaceدار به‌جای نام ساده از متدهای namespace-aware و localName استفاده کن. (تمرین «getElementsByTagNameNS()» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(455,
        "getElementById()",
        "getElementById(): DOM روش‌های متعددی برای یافتن گره‌ها، پیمایش روابط و خواندن نام، نوع و مقدار آن‌ها دارد.",
        ["getElementById(): getElementsByTagName، getElementsByTagNameNS، getElementById و getAttribute دسترسی مستقیم به عناصر و ویژگی‌ها را فراهم می‌کنند.", "getElementById(): childNodes، parentNode، siblingها، children، nodeName/nodeType/nodeValue/textContent و namespaceURI پیمایش دقیق درخت را ممکن می‌کنند.", "این درس بخشی از «25. DOM Navigation and Accessing XML» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<!DOCTYPE root [<!ATTLIST item id ID #REQUIRED>]><root><item id=\"a\">A</item></root>', 'application/xml');\nconsole.log(doc.getElementById('a').textContent);",
        "A",
        "در اسناد namespaceدار به‌جای نام ساده از متدهای namespace-aware و localName استفاده کن. (تمرین «getElementById()» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(456,
        "getAttribute()",
        "getAttribute(): DOM روش‌های متعددی برای یافتن گره‌ها، پیمایش روابط و خواندن نام، نوع و مقدار آن‌ها دارد.",
        ["getAttribute(): getElementsByTagName، getElementsByTagNameNS، getElementById و getAttribute دسترسی مستقیم به عناصر و ویژگی‌ها را فراهم می‌کنند.", "getAttribute(): childNodes، parentNode، siblingها، children، nodeName/nodeType/nodeValue/textContent و namespaceURI پیمایش دقیق درخت را ممکن می‌کنند.", "این درس بخشی از «25. DOM Navigation and Accessing XML» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note lang=\"fa\" />', 'application/xml');\nconsole.log(doc.documentElement.getAttribute('lang'));",
        "fa",
        "در اسناد namespaceدار به‌جای نام ساده از متدهای namespace-aware و localName استفاده کن. (تمرین «getAttribute()» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(457,
        "getAttributeNode()",
        "getAttributeNode(): DOM روش‌های متعددی برای یافتن گره‌ها، پیمایش روابط و خواندن نام، نوع و مقدار آن‌ها دارد.",
        ["getAttributeNode(): getElementsByTagName، getElementsByTagNameNS، getElementById و getAttribute دسترسی مستقیم به عناصر و ویژگی‌ها را فراهم می‌کنند.", "getAttributeNode(): childNodes، parentNode، siblingها، children، nodeName/nodeType/nodeValue/textContent و namespaceURI پیمایش دقیق درخت را ممکن می‌کنند.", "این درس بخشی از «25. DOM Navigation and Accessing XML» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note lang=\"fa\" />', 'application/xml');\nconsole.log(doc.documentElement.getAttributeNode('lang').value);",
        "fa",
        "در اسناد namespaceدار به‌جای نام ساده از متدهای namespace-aware و localName استفاده کن. (تمرین «getAttributeNode()» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(458,
        "hasAttribute()",
        "hasAttribute(): DOM روش‌های متعددی برای یافتن گره‌ها، پیمایش روابط و خواندن نام، نوع و مقدار آن‌ها دارد.",
        ["hasAttribute(): getElementsByTagName، getElementsByTagNameNS، getElementById و getAttribute دسترسی مستقیم به عناصر و ویژگی‌ها را فراهم می‌کنند.", "hasAttribute(): childNodes، parentNode، siblingها، children، nodeName/nodeType/nodeValue/textContent و namespaceURI پیمایش دقیق درخت را ممکن می‌کنند.", "این درس بخشی از «25. DOM Navigation and Accessing XML» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note lang=\"fa\" />', 'application/xml');\nconsole.log(doc.documentElement.hasAttribute('lang'), doc.documentElement.hasAttribute('id'));",
        "true false",
        "در اسناد namespaceدار به‌جای نام ساده از متدهای namespace-aware و localName استفاده کن. (تمرین «hasAttribute()» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(459,
        "childNodes",
        "childNodes: DOM روش‌های متعددی برای یافتن گره‌ها، پیمایش روابط و خواندن نام، نوع و مقدار آن‌ها دارد.",
        ["childNodes: getElementsByTagName، getElementsByTagNameNS، getElementById و getAttribute دسترسی مستقیم به عناصر و ویژگی‌ها را فراهم می‌کنند.", "childNodes: childNodes، parentNode، siblingها، children، nodeName/nodeType/nodeValue/textContent و namespaceURI پیمایش دقیق درخت را ممکن می‌کنند.", "این درس بخشی از «25. DOM Navigation and Accessing XML» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note><to>Ali</to><message>Hi</message></note>', 'application/xml');\nconsole.log(doc.documentElement.childNodes.length);",
        "2",
        "در اسناد namespaceدار به‌جای نام ساده از متدهای namespace-aware و localName استفاده کن. (تمرین «childNodes» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(460,
        "firstChild and lastChild",
        "firstChild and lastChild: DOM روش‌های متعددی برای یافتن گره‌ها، پیمایش روابط و خواندن نام، نوع و مقدار آن‌ها دارد.",
        ["firstChild and lastChild: getElementsByTagName، getElementsByTagNameNS، getElementById و getAttribute دسترسی مستقیم به عناصر و ویژگی‌ها را فراهم می‌کنند.", "firstChild and lastChild: childNodes، parentNode، siblingها، children، nodeName/nodeType/nodeValue/textContent و namespaceURI پیمایش دقیق درخت را ممکن می‌کنند.", "این درس بخشی از «25. DOM Navigation and Accessing XML» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note><to>Ali</to><message>Hi</message></note>', 'application/xml');\nconst root = doc.documentElement;\nconsole.log(root.firstChild.nodeName, root.lastChild.nodeName);",
        "to message",
        "در اسناد namespaceدار به‌جای نام ساده از متدهای namespace-aware و localName استفاده کن. (تمرین «firstChild and lastChild» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(461,
        "parentNode",
        "parentNode: DOM روش‌های متعددی برای یافتن گره‌ها، پیمایش روابط و خواندن نام، نوع و مقدار آن‌ها دارد.",
        ["parentNode: getElementsByTagName، getElementsByTagNameNS، getElementById و getAttribute دسترسی مستقیم به عناصر و ویژگی‌ها را فراهم می‌کنند.", "parentNode: childNodes، parentNode، siblingها، children، nodeName/nodeType/nodeValue/textContent و namespaceURI پیمایش دقیق درخت را ممکن می‌کنند.", "این درس بخشی از «25. DOM Navigation and Accessing XML» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note><to>Ali</to></note>', 'application/xml');\nconsole.log(doc.getElementsByTagName('to')[0].parentNode.nodeName);",
        "note",
        "در اسناد namespaceدار به‌جای نام ساده از متدهای namespace-aware و localName استفاده کن. (تمرین «parentNode» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(462,
        "nextSibling and previousSibling",
        "nextSibling and previousSibling: DOM روش‌های متعددی برای یافتن گره‌ها، پیمایش روابط و خواندن نام، نوع و مقدار آن‌ها دارد.",
        ["nextSibling and previousSibling: getElementsByTagName، getElementsByTagNameNS، getElementById و getAttribute دسترسی مستقیم به عناصر و ویژگی‌ها را فراهم می‌کنند.", "nextSibling and previousSibling: childNodes، parentNode، siblingها، children، nodeName/nodeType/nodeValue/textContent و namespaceURI پیمایش دقیق درخت را ممکن می‌کنند.", "این درس بخشی از «25. DOM Navigation and Accessing XML» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note><to>Ali</to><message>Hi</message></note>', 'application/xml');\nconst to = doc.getElementsByTagName('to')[0];\nconsole.log(to.nextSibling.nodeName, to.nextSibling.previousSibling.nodeName);",
        "message to",
        "در اسناد namespaceدار به‌جای نام ساده از متدهای namespace-aware و localName استفاده کن. (تمرین «nextSibling and previousSibling» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(463,
        "children and Element Siblings",
        "children and Element Siblings: DOM روش‌های متعددی برای یافتن گره‌ها، پیمایش روابط و خواندن نام، نوع و مقدار آن‌ها دارد.",
        ["children and Element Siblings: getElementsByTagName، getElementsByTagNameNS، getElementById و getAttribute دسترسی مستقیم به عناصر و ویژگی‌ها را فراهم می‌کنند.", "children and Element Siblings: childNodes، parentNode، siblingها، children، nodeName/nodeType/nodeValue/textContent و namespaceURI پیمایش دقیق درخت را ممکن می‌کنند.", "این درس بخشی از «25. DOM Navigation and Accessing XML» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note>text<to>Ali</to><message>Hi</message></note>', 'application/xml');\nconst root = doc.documentElement;\nconsole.log(root.children.length, root.firstElementChild.nodeName);",
        "2 to",
        "در اسناد namespaceدار به‌جای نام ساده از متدهای namespace-aware و localName استفاده کن. (تمرین «children and Element Siblings» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(464,
        "Node Properties",
        "Node Properties: DOM روش‌های متعددی برای یافتن گره‌ها، پیمایش روابط و خواندن نام، نوع و مقدار آن‌ها دارد.",
        ["Node Properties: getElementsByTagName، getElementsByTagNameNS، getElementById و getAttribute دسترسی مستقیم به عناصر و ویژگی‌ها را فراهم می‌کنند.", "Node Properties: childNodes، parentNode، siblingها، children، nodeName/nodeType/nodeValue/textContent و namespaceURI پیمایش دقیق درخت را ممکن می‌کنند.", "این درس بخشی از «25. DOM Navigation and Accessing XML» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note id=\"1\">Hello</note>', 'application/xml');\nconst el = doc.documentElement;\nconsole.log(el.nodeName, el.nodeType, el.nodeValue, el.textContent);",
        "note 1 null Hello",
        "در اسناد namespaceدار به‌جای نام ساده از متدهای namespace-aware و localName استفاده کن. (تمرین «Node Properties» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(465,
        "nodeName",
        "nodeName: DOM روش‌های متعددی برای یافتن گره‌ها، پیمایش روابط و خواندن نام، نوع و مقدار آن‌ها دارد.",
        ["nodeName: getElementsByTagName، getElementsByTagNameNS، getElementById و getAttribute دسترسی مستقیم به عناصر و ویژگی‌ها را فراهم می‌کنند.", "nodeName: childNodes، parentNode، siblingها، children، nodeName/nodeType/nodeValue/textContent و namespaceURI پیمایش دقیق درخت را ممکن می‌کنند.", "این درس بخشی از «25. DOM Navigation and Accessing XML» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note id=\"1\">Hello</note>', 'application/xml');\nconst el = doc.documentElement;\nconsole.log(el.nodeName, el.nodeType, el.nodeValue, el.textContent);",
        "note 1 null Hello",
        "در اسناد namespaceدار به‌جای نام ساده از متدهای namespace-aware و localName استفاده کن. (تمرین «nodeName» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(466,
        "nodeType",
        "nodeType: DOM روش‌های متعددی برای یافتن گره‌ها، پیمایش روابط و خواندن نام، نوع و مقدار آن‌ها دارد.",
        ["nodeType: getElementsByTagName، getElementsByTagNameNS، getElementById و getAttribute دسترسی مستقیم به عناصر و ویژگی‌ها را فراهم می‌کنند.", "nodeType: childNodes، parentNode، siblingها، children، nodeName/nodeType/nodeValue/textContent و namespaceURI پیمایش دقیق درخت را ممکن می‌کنند.", "این درس بخشی از «25. DOM Navigation and Accessing XML» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note id=\"1\">Hello</note>', 'application/xml');\nconst el = doc.documentElement;\nconsole.log(el.nodeName, el.nodeType, el.nodeValue, el.textContent);",
        "note 1 null Hello",
        "در اسناد namespaceدار به‌جای نام ساده از متدهای namespace-aware و localName استفاده کن. (تمرین «nodeType» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(467,
        "nodeValue",
        "nodeValue: DOM روش‌های متعددی برای یافتن گره‌ها، پیمایش روابط و خواندن نام، نوع و مقدار آن‌ها دارد.",
        ["nodeValue: getElementsByTagName، getElementsByTagNameNS، getElementById و getAttribute دسترسی مستقیم به عناصر و ویژگی‌ها را فراهم می‌کنند.", "nodeValue: childNodes، parentNode، siblingها، children، nodeName/nodeType/nodeValue/textContent و namespaceURI پیمایش دقیق درخت را ممکن می‌کنند.", "این درس بخشی از «25. DOM Navigation and Accessing XML» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note id=\"1\">Hello</note>', 'application/xml');\nconst el = doc.documentElement;\nconsole.log(el.nodeName, el.nodeType, el.nodeValue, el.textContent);",
        "note 1 null Hello",
        "در اسناد namespaceدار به‌جای نام ساده از متدهای namespace-aware و localName استفاده کن. (تمرین «nodeValue» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(468,
        "textContent",
        "textContent: DOM روش‌های متعددی برای یافتن گره‌ها، پیمایش روابط و خواندن نام، نوع و مقدار آن‌ها دارد.",
        ["textContent: getElementsByTagName، getElementsByTagNameNS، getElementById و getAttribute دسترسی مستقیم به عناصر و ویژگی‌ها را فراهم می‌کنند.", "textContent: childNodes، parentNode، siblingها، children، nodeName/nodeType/nodeValue/textContent و namespaceURI پیمایش دقیق درخت را ممکن می‌کنند.", "این درس بخشی از «25. DOM Navigation and Accessing XML» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note id=\"1\">Hello</note>', 'application/xml');\nconst el = doc.documentElement;\nconsole.log(el.nodeName, el.nodeType, el.nodeValue, el.textContent);",
        "note 1 null Hello",
        "در اسناد namespaceدار به‌جای نام ساده از متدهای namespace-aware و localName استفاده کن. (تمرین «textContent» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(469,
        "Namespace URI and Prefix",
        "Namespace URI and Prefix: DOM روش‌های متعددی برای یافتن گره‌ها، پیمایش روابط و خواندن نام، نوع و مقدار آن‌ها دارد.",
        ["Namespace URI and Prefix: getElementsByTagName، getElementsByTagNameNS، getElementById و getAttribute دسترسی مستقیم به عناصر و ویژگی‌ها را فراهم می‌کنند.", "Namespace URI and Prefix: childNodes، parentNode، siblingها، children، nodeName/nodeType/nodeValue/textContent و namespaceURI پیمایش دقیق درخت را ممکن می‌کنند.", "این درس بخشی از «25. DOM Navigation and Accessing XML» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<x:note xmlns:x=\"urn:notes\">Hi</x:note>', 'application/xml');\nconst el = doc.documentElement;\nconsole.log(el.prefix, el.localName, el.namespaceURI);",
        "x note urn:notes",
        "در اسناد namespaceدار به‌جای نام ساده از متدهای namespace-aware و localName استفاده کن. (تمرین «Namespace URI and Prefix» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(470,
        "DOM Traversal",
        "DOM Traversal: DOM روش‌های متعددی برای یافتن گره‌ها، پیمایش روابط و خواندن نام، نوع و مقدار آن‌ها دارد.",
        ["DOM Traversal: getElementsByTagName، getElementsByTagNameNS، getElementById و getAttribute دسترسی مستقیم به عناصر و ویژگی‌ها را فراهم می‌کنند.", "DOM Traversal: childNodes، parentNode، siblingها، children، nodeName/nodeType/nodeValue/textContent و namespaceURI پیمایش دقیق درخت را ممکن می‌کنند.", "این درس بخشی از «25. DOM Navigation and Accessing XML» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<root><a><b>1</b></a><c>2</c></root>', 'application/xml');\nconsole.log([...doc.documentElement.children].map(el => el.nodeName).join(','));",
        "a,c",
        "در اسناد namespaceدار به‌جای نام ساده از متدهای namespace-aware و localName استفاده کن. (تمرین «DOM Traversal» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(471,
        "Node Iterators",
        "Node Iterators: DOM روش‌های متعددی برای یافتن گره‌ها، پیمایش روابط و خواندن نام، نوع و مقدار آن‌ها دارد.",
        ["Node Iterators: getElementsByTagName، getElementsByTagNameNS، getElementById و getAttribute دسترسی مستقیم به عناصر و ویژگی‌ها را فراهم می‌کنند.", "Node Iterators: childNodes، parentNode، siblingها، children، nodeName/nodeType/nodeValue/textContent و namespaceURI پیمایش دقیق درخت را ممکن می‌کنند.", "این درس بخشی از «25. DOM Navigation and Accessing XML» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<root><a>1</a><b>2</b></root>', 'application/xml');\nconst iterator = doc.createNodeIterator(doc.documentElement, NodeFilter.SHOW_ELEMENT);\nconst names = [];\nlet node;\nwhile ((node = iterator.nextNode())) names.push(node.nodeName);\nconsole.log(names.join(','));",
        "root,a,b",
        "در اسناد namespaceدار به‌جای نام ساده از متدهای namespace-aware و localName استفاده کن. (تمرین «Node Iterators» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(472,
        "Tree Walkers",
        "Tree Walkers: DOM روش‌های متعددی برای یافتن گره‌ها، پیمایش روابط و خواندن نام، نوع و مقدار آن‌ها دارد.",
        ["Tree Walkers: getElementsByTagName، getElementsByTagNameNS، getElementById و getAttribute دسترسی مستقیم به عناصر و ویژگی‌ها را فراهم می‌کنند.", "Tree Walkers: childNodes، parentNode، siblingها، children، nodeName/nodeType/nodeValue/textContent و namespaceURI پیمایش دقیق درخت را ممکن می‌کنند.", "این درس بخشی از «25. DOM Navigation and Accessing XML» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<root><a>1</a><b>2</b></root>', 'application/xml');\nconst walker = doc.createTreeWalker(doc.documentElement, NodeFilter.SHOW_ELEMENT);\nconst names = [];\nlet node;\nwhile ((node = walker.nextNode())) names.push(node.nodeName);\nconsole.log(names.join(','));",
        "root,a,b",
        "در اسناد namespaceدار به‌جای نام ساده از متدهای namespace-aware و localName استفاده کن. (تمرین «Tree Walkers» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

})();
