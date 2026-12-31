(function () {
    const add = htmlGroup("38. HTML DOM and Document Structure APIs");

    add(870,
        "Introduction to the DOM",
        "در این درس «Introduction to the DOM» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["Introduction to the DOM: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "Introduction to the DOM: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: Introduction to the DOM\n<ul id=\"list\"><li>اول</li></ul>\n<script>\n  const list = document.getElementById(\"list\");\n  const item = document.createElement(\"li\");\n  item.textContent = \"دوم\";\n  list.appendChild(item);\n  console.log(list.children.length);\n</script>",
        "نتیجه: درخت DOM با جاوااسکریپت خوانده یا تغییر داده شد.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(871,
        "Document Object Model",
        "در این درس «Document Object Model» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["Document Object Model: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "Document Object Model: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: Document Object Model\nconst nodes = document.querySelectorAll(\"li\");\nconst live = document.getElementsByClassName(\"item\");\nconsole.log(nodes.length, live.length);\nconsole.log(document.querySelector(\"main\") instanceof HTMLElement);",
        "نتیجه: NodeList و HTMLCollection و نوع عنصر در DOM بررسی شدند.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(872,
        "DOM Tree",
        "در این درس «DOM Tree» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["DOM Tree: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "DOM Tree: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: DOM Tree\nconst nodes = document.querySelectorAll(\"li\");\nconst live = document.getElementsByClassName(\"item\");\nconsole.log(nodes.length, live.length);\nconsole.log(document.querySelector(\"main\") instanceof HTMLElement);",
        "نتیجه: NodeList و HTMLCollection و نوع عنصر در DOM بررسی شدند.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(873,
        "Document Node",
        "در این درس «Document Node» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["Document Node: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "Document Node: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: Document Node\nconsole.log(document.nodeType, document.documentElement.tagName);",
        "خروجی: 9 HTML — نوع گرهٔ سند.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(874,
        "Element Nodes",
        "در این درس «Element Nodes» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["Element Nodes: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "Element Nodes: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: Element Nodes\nconst el = document.querySelector(\"main\");\nconsole.log(el.nodeType, el.tagName);",
        "خروجی: 1 MAIN — نوع گرهٔ عنصر.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(875,
        "Text Nodes",
        "در این درس «Text Nodes» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["Text Nodes: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "Text Nodes: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: Text Nodes\nconst text = document.createTextNode(\"متن تازه\");\ndocument.querySelector(\"p\").appendChild(text);\nconsole.log(text.nodeType);",
        "خروجی: 3 — نوع گرهٔ متنی.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(876,
        "Attribute Nodes",
        "در این درس «Attribute Nodes» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["Attribute Nodes: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "Attribute Nodes: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: Attribute Nodes\nconst link = document.querySelector(\"a\");\nconst attr = link.getAttributeNode(\"href\");\nconsole.log(attr.nodeType, attr.value);",
        "خروجی: 2 و مقدار href — نوع گرهٔ صفت.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(877,
        "Comment Nodes",
        "در این درس «Comment Nodes» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["Comment Nodes: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "Comment Nodes: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: Comment Nodes\nconst comment = document.createComment(\"یادداشت\");\ndocument.body.appendChild(comment);\nconsole.log(comment.nodeType);",
        "خروجی: 8 — نوع گرهٔ کامنت.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(878,
        "DocumentFragment",
        "در این درس «DocumentFragment» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["DocumentFragment: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "DocumentFragment: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: DocumentFragment\nconst list = document.getElementById(\"list\");\nconst fragment = document.createDocumentFragment();\n[\"اول\", \"دوم\", \"سوم\"].forEach(text => {\n  const li = document.createElement(\"li\");\n  li.textContent = text;\n  fragment.appendChild(li);\n});\nlist.appendChild(fragment);",
        "نتیجه: سه آیتم با یک بار افزودن به DOM متصل شدند.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(879,
        "DOM Interfaces",
        "در این درس «DOM Interfaces» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["DOM Interfaces: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "DOM Interfaces: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: DOM Interfaces\nconst nodes = document.querySelectorAll(\"li\");\nconst live = document.getElementsByClassName(\"item\");\nconsole.log(nodes.length, live.length);\nconsole.log(document.querySelector(\"main\") instanceof HTMLElement);",
        "نتیجه: NodeList و HTMLCollection و نوع عنصر در DOM بررسی شدند.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(880,
        "Document Interface",
        "در این درس «Document Interface» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["Document Interface: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "Document Interface: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: Document Interface\nconst nodes = document.querySelectorAll(\"li\");\nconst live = document.getElementsByClassName(\"item\");\nconsole.log(nodes.length, live.length);\nconsole.log(document.querySelector(\"main\") instanceof HTMLElement);",
        "نتیجه: NodeList و HTMLCollection و نوع عنصر در DOM بررسی شدند.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(881,
        "HTMLElement Interface",
        "در این درس «HTMLElement Interface» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["HTMLElement Interface: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "HTMLElement Interface: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: HTMLElement Interface\nconst nodes = document.querySelectorAll(\"li\");\nconst live = document.getElementsByClassName(\"item\");\nconsole.log(nodes.length, live.length);\nconsole.log(document.querySelector(\"main\") instanceof HTMLElement);",
        "نتیجه: NodeList و HTMLCollection و نوع عنصر در DOM بررسی شدند.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(882,
        "Element Interface",
        "در این درس «Element Interface» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["Element Interface: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "Element Interface: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: Element Interface\nconst nodes = document.querySelectorAll(\"li\");\nconst live = document.getElementsByClassName(\"item\");\nconsole.log(nodes.length, live.length);\nconsole.log(document.querySelector(\"main\") instanceof HTMLElement);",
        "نتیجه: NodeList و HTMLCollection و نوع عنصر در DOM بررسی شدند.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(883,
        "Node Interface",
        "در این درس «Node Interface» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["Node Interface: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "Node Interface: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: Node Interface\nconst nodes = document.querySelectorAll(\"li\");\nconst live = document.getElementsByClassName(\"item\");\nconsole.log(nodes.length, live.length);\nconsole.log(document.querySelector(\"main\") instanceof HTMLElement);",
        "نتیجه: NodeList و HTMLCollection و نوع عنصر در DOM بررسی شدند.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(884,
        "Text Interface",
        "در این درس «Text Interface» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["Text Interface: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "Text Interface: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: Text Interface\n<ul id=\"list\"><li>اول</li></ul>\n<script>\n  const list = document.getElementById(\"list\");\n  const item = document.createElement(\"li\");\n  item.textContent = \"دوم\";\n  list.appendChild(item);\n  console.log(list.children.length);\n</script>",
        "نتیجه: درخت DOM با جاوااسکریپت خوانده یا تغییر داده شد.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(885,
        "Attr Interface",
        "در این درس «Attr Interface» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["Attr Interface: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "Attr Interface: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: Attr Interface\n<ul id=\"list\"><li>اول</li></ul>\n<script>\n  const list = document.getElementById(\"list\");\n  const item = document.createElement(\"li\");\n  item.textContent = \"دوم\";\n  list.appendChild(item);\n  console.log(list.children.length);\n</script>",
        "نتیجه: درخت DOM با جاوااسکریپت خوانده یا تغییر داده شد.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(886,
        "NodeList",
        "در این درس «NodeList» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["NodeList: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "NodeList: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: NodeList\nconst nodes = document.querySelectorAll(\"li\");\nconst live = document.getElementsByClassName(\"item\");\nconsole.log(nodes.length, live.length);\nconsole.log(document.querySelector(\"main\") instanceof HTMLElement);",
        "نتیجه: NodeList و HTMLCollection و نوع عنصر در DOM بررسی شدند.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(887,
        "HTMLCollection",
        "در این درس «HTMLCollection» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["HTMLCollection: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "HTMLCollection: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: HTMLCollection\nconst nodes = document.querySelectorAll(\"li\");\nconst live = document.getElementsByClassName(\"item\");\nconsole.log(nodes.length, live.length);\nconsole.log(document.querySelector(\"main\") instanceof HTMLElement);",
        "نتیجه: NodeList و HTMLCollection و نوع عنصر در DOM بررسی شدند.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(888,
        "DOM Traversal",
        "در این درس «DOM Traversal» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["DOM Traversal: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "DOM Traversal: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: DOM Traversal\nconst main = document.querySelector(\"main\");\nconsole.log(main.children.length, main.firstElementChild.tagName);",
        "نتیجه: تعداد فرزندان و نخستین فرزند عنصر main خوانده شد.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(889,
        "Parent and Child Relationships",
        "در این درس «Parent and Child Relationships» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["Parent and Child Relationships: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "Parent and Child Relationships: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: Parent and Child Relationships\nconst item = document.getElementById(\"item\");\nconsole.log(item.parentElement.tagName);\nconsole.log(item.nextElementSibling.textContent);",
        "نتیجه: والد و خواهر/برادر بعدی عنصر از درخت DOM خوانده شد.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(890,
        "Sibling Relationships",
        "در این درس «Sibling Relationships» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["Sibling Relationships: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "Sibling Relationships: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: Sibling Relationships\nconst item = document.getElementById(\"item\");\nconsole.log(item.parentElement.tagName);\nconsole.log(item.nextElementSibling.textContent);",
        "نتیجه: والد و خواهر/برادر بعدی عنصر از درخت DOM خوانده شد.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(891,
        "DOM Tree Manipulation",
        "در این درس «DOM Tree Manipulation» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["DOM Tree Manipulation: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "DOM Tree Manipulation: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: DOM Tree Manipulation\nconst nodes = document.querySelectorAll(\"li\");\nconst live = document.getElementsByClassName(\"item\");\nconsole.log(nodes.length, live.length);\nconsole.log(document.querySelector(\"main\") instanceof HTMLElement);",
        "نتیجه: NodeList و HTMLCollection و نوع عنصر در DOM بررسی شدند.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(892,
        "Creating Elements",
        "در این درس «Creating Elements» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["Creating Elements: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "Creating Elements: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: Creating Elements\nconst li = document.createElement(\"li\");\nli.textContent = \"آیتم تازه\";\ndocument.getElementById(\"list\").appendChild(li);",
        "نتیجه: عنصر li ساخته و به فهرست اضافه شد.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(893,
        "Removing Elements",
        "در این درس «Removing Elements» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["Removing Elements: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "Removing Elements: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: Removing Elements\nconst item = document.getElementById(\"old-item\");\nitem.remove();\nconsole.log(document.getElementById(\"old-item\"));",
        "خروجی: null — عنصر از DOM حذف شد.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(894,
        "Replacing Elements",
        "در این درس «Replacing Elements» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["Replacing Elements: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "Replacing Elements: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: Replacing Elements\nconst oldItem = document.getElementById(\"old\");\nconst newItem = document.createElement(\"p\");\nnewItem.textContent = \"محتوای تازه\";\noldItem.replaceWith(newItem);",
        "نتیجه: عنصر قدیمی با پاراگراف تازه جایگزین شد.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(895,
        "Updating Element Attributes",
        "در این درس «Updating Element Attributes» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["Updating Element Attributes: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "Updating Element Attributes: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: Updating Element Attributes\nconst link = document.querySelector(\"a\");\nlink.setAttribute(\"href\", \"/docs\");\nlink.setAttribute(\"aria-current\", \"page\");",
        "نتیجه: صفت‌های href و aria-current روی پیوند به‌روزرسانی شدند.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(896,
        "DOM Serialization",
        "در این درس «DOM Serialization» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["DOM Serialization: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "DOM Serialization: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: DOM Serialization\nconst xml = new XMLSerializer().serializeToString(document.querySelector(\"main\"));\nconsole.log(xml);",
        "نتیجه: ساختار عنصر main به رشتهٔ HTML/XML تبدیل شد.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(897,
        "DOM Parsing",
        "در این درس «DOM Parsing» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["DOM Parsing: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "DOM Parsing: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: DOM Parsing\nconst parser = new DOMParser();\nconst doc = parser.parseFromString(\"<main><h1>سلام</h1></main>\", \"text/html\");\nconsole.log(doc.querySelector(\"h1\").textContent);",
        "خروجی: سلام — متن از رشتهٔ HTML استخراج شد.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

    add(898,
        "DOM Best Practices",
        "در این درس «DOM Best Practices» را بررسی می‌کنیم. DOM نمایش درختی سند HTML در حافظهٔ مرورگر است که با جاوااسکریپت قابل خواندن و تغییر است.",
        ["DOM Best Practices: Nodeها انواع مختلفی دارند و عناصر، متن، صفت و کامنت را نمایش می‌دهند.", "DOM Best Practices: متدهای Document و Element امکان جستجو، ایجاد، حذف و تغییر عناصر را می‌دهند.", "کاربرد عملی: ساخت رابط پویا، جستجوی عناصر و به‌روزرسانی محتوا."],
        "// موضوع: DOM Best Practices\nconst fragment = document.createDocumentFragment();\nconst data = [\"HTML\", \"CSS\", \"JavaScript\"];\nfor (const name of data) {\n  const li = document.createElement(\"li\");\n  li.textContent = name;\n  fragment.appendChild(li);\n}\ndocument.getElementById(\"list\").appendChild(fragment);",
        "نتیجه: ساخت DOM با DocumentFragment و textContent امن و کارآمد انجام شد.",
        "تغییرات DOM را دسته‌بندی کنید و از innerHTML با دادهٔ نامعتبر استفاده نکنید.",
        "javascript");

})();
