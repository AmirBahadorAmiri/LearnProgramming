(function () {
    const add = cssGroup("53. CSS Object Model and Browser Developer Tools");

    add(1448,
        "CSS Object Model (CSSOM)",
        "در این درس «CSS Object Model (CSSOM)» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["CSS Object Model (CSSOM): CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "CSS Object Model (CSSOM): ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "// CSS Object Model (CSSOM)\nconst sheet = document.styleSheets[0];\nsheet.insertRule(\".highlight { color: #2563eb; }\", sheet.cssRules.length);\nconst el = document.querySelector(\".card\");\nel.classList.add(\"active\");\nel.style.setProperty(\"--gap\", \"1rem\");\nconst gap = getComputedStyle(el).getPropertyValue(\"--gap\");\nconsole.log(gap);",
        "خروجی: 1rem",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "javascript");

    add(1449,
        "CSSStyleSheet",
        "در این درس «CSSStyleSheet» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["CSSStyleSheet: CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "CSSStyleSheet: ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "// CSSStyleSheet\nconst sheet = document.styleSheets[0];\nsheet.insertRule(\".highlight { color: #2563eb; }\", sheet.cssRules.length);\nconst el = document.querySelector(\".card\");\nel.classList.add(\"active\");\nel.style.setProperty(\"--gap\", \"1rem\");\nconst gap = getComputedStyle(el).getPropertyValue(\"--gap\");\nconsole.log(gap);",
        "خروجی: 1rem",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "javascript");

    add(1450,
        "CSSRule",
        "در این درس «CSSRule» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["CSSRule: CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "CSSRule: ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "// CSSRule\nconst sheet = document.styleSheets[0];\nsheet.insertRule(\".highlight { color: #2563eb; }\", sheet.cssRules.length);\nconst el = document.querySelector(\".card\");\nel.classList.add(\"active\");\nel.style.setProperty(\"--gap\", \"1rem\");\nconst gap = getComputedStyle(el).getPropertyValue(\"--gap\");\nconsole.log(gap);",
        "خروجی: 1rem",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "javascript");

    add(1451,
        "CSSStyleRule",
        "در این درس «CSSStyleRule» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["CSSStyleRule: CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "CSSStyleRule: ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "// CSSStyleRule\nconst sheet = document.styleSheets[0];\nsheet.insertRule(\".highlight { color: #2563eb; }\", sheet.cssRules.length);\nconst el = document.querySelector(\".card\");\nel.classList.add(\"active\");\nel.style.setProperty(\"--gap\", \"1rem\");\nconst gap = getComputedStyle(el).getPropertyValue(\"--gap\");\nconsole.log(gap);",
        "خروجی: 1rem",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "javascript");

    add(1452,
        "CSSStyleDeclaration",
        "در این درس «CSSStyleDeclaration» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["CSSStyleDeclaration: CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "CSSStyleDeclaration: ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "// CSSStyleDeclaration\nconst sheet = document.styleSheets[0];\nsheet.insertRule(\".highlight { color: #2563eb; }\", sheet.cssRules.length);\nconst el = document.querySelector(\".card\");\nel.classList.add(\"active\");\nel.style.setProperty(\"--gap\", \"1rem\");\nconst gap = getComputedStyle(el).getPropertyValue(\"--gap\");\nconsole.log(gap);",
        "خروجی: 1rem",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "javascript");

    add(1453,
        "CSSRuleList",
        "در این درس «CSSRuleList» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["CSSRuleList: CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "CSSRuleList: ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "// CSSRuleList\nconst sheet = document.styleSheets[0];\nsheet.insertRule(\".highlight { color: #2563eb; }\", sheet.cssRules.length);\nconst el = document.querySelector(\".card\");\nel.classList.add(\"active\");\nel.style.setProperty(\"--gap\", \"1rem\");\nconst gap = getComputedStyle(el).getPropertyValue(\"--gap\");\nconsole.log(gap);",
        "خروجی: 1rem",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "javascript");

    add(1454,
        "StyleSheetList",
        "در این درس «StyleSheetList» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["StyleSheetList: CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "StyleSheetList: ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "// StyleSheetList\nconst sheet = document.styleSheets[0];\nsheet.insertRule(\".highlight { color: #2563eb; }\", sheet.cssRules.length);\nconst el = document.querySelector(\".card\");\nel.classList.add(\"active\");\nel.style.setProperty(\"--gap\", \"1rem\");\nconst gap = getComputedStyle(el).getPropertyValue(\"--gap\");\nconsole.log(gap);",
        "خروجی: 1rem",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "javascript");

    add(1455,
        "CSSStyleSheet.insertRule()",
        "در این درس «CSSStyleSheet.insertRule()» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["CSSStyleSheet.insertRule(): CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "CSSStyleSheet.insertRule(): ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "// CSSStyleSheet.insertRule()\nconst sheet = document.styleSheets[0];\nsheet.insertRule(\".highlight { color: #2563eb; }\", sheet.cssRules.length);\nconst el = document.querySelector(\".card\");\nel.classList.add(\"active\");\nel.style.setProperty(\"--gap\", \"1rem\");\nconst gap = getComputedStyle(el).getPropertyValue(\"--gap\");\nconsole.log(gap);",
        "خروجی: 1rem",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "javascript");

    add(1456,
        "CSSStyleSheet.deleteRule()",
        "در این درس «CSSStyleSheet.deleteRule()» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["CSSStyleSheet.deleteRule(): CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "CSSStyleSheet.deleteRule(): ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "// CSSStyleSheet.deleteRule()\nconst sheet = document.styleSheets[0];\nsheet.insertRule(\".highlight { color: #2563eb; }\", sheet.cssRules.length);\nconst el = document.querySelector(\".card\");\nel.classList.add(\"active\");\nel.style.setProperty(\"--gap\", \"1rem\");\nconst gap = getComputedStyle(el).getPropertyValue(\"--gap\");\nconsole.log(gap);",
        "خروجی: 1rem",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "javascript");

    add(1457,
        "HTMLElement.style",
        "در این درس «HTMLElement.style» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["HTMLElement.style: CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "HTMLElement.style: ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "// HTMLElement.style\nconst sheet = document.styleSheets[0];\nsheet.insertRule(\".highlight { color: #2563eb; }\", sheet.cssRules.length);\nconst el = document.querySelector(\".card\");\nel.classList.add(\"active\");\nel.style.setProperty(\"--gap\", \"1rem\");\nconst gap = getComputedStyle(el).getPropertyValue(\"--gap\");\nconsole.log(gap);",
        "خروجی: 1rem",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "javascript");

    add(1458,
        "Element.classList",
        "در این درس «Element.classList» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["Element.classList: CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "Element.classList: ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "// Element.classList\nconst sheet = document.styleSheets[0];\nsheet.insertRule(\".highlight { color: #2563eb; }\", sheet.cssRules.length);\nconst el = document.querySelector(\".card\");\nel.classList.add(\"active\");\nel.style.setProperty(\"--gap\", \"1rem\");\nconst gap = getComputedStyle(el).getPropertyValue(\"--gap\");\nconsole.log(gap);",
        "خروجی: 1rem",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "javascript");

    add(1459,
        "Computed Styles",
        "در این درس «Computed Styles» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["Computed Styles: CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "Computed Styles: ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "// Computed Styles\nconst sheet = document.styleSheets[0];\nsheet.insertRule(\".highlight { color: #2563eb; }\", sheet.cssRules.length);\nconst el = document.querySelector(\".card\");\nel.classList.add(\"active\");\nel.style.setProperty(\"--gap\", \"1rem\");\nconst gap = getComputedStyle(el).getPropertyValue(\"--gap\");\nconsole.log(gap);",
        "خروجی: 1rem",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "javascript");

    add(1460,
        "getComputedStyle()",
        "در این درس «getComputedStyle()» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["getComputedStyle(): CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "getComputedStyle(): ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "// getComputedStyle()\nconst sheet = document.styleSheets[0];\nsheet.insertRule(\".highlight { color: #2563eb; }\", sheet.cssRules.length);\nconst el = document.querySelector(\".card\");\nel.classList.add(\"active\");\nel.style.setProperty(\"--gap\", \"1rem\");\nconst gap = getComputedStyle(el).getPropertyValue(\"--gap\");\nconsole.log(gap);",
        "خروجی: 1rem",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "javascript");

    add(1461,
        "Reading CSS with JavaScript",
        "در این درس «Reading CSS with JavaScript» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["Reading CSS with JavaScript: CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "Reading CSS with JavaScript: ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "// Reading CSS with JavaScript\nconst sheet = document.styleSheets[0];\nsheet.insertRule(\".highlight { color: #2563eb; }\", sheet.cssRules.length);\nconst el = document.querySelector(\".card\");\nel.classList.add(\"active\");\nel.style.setProperty(\"--gap\", \"1rem\");\nconst gap = getComputedStyle(el).getPropertyValue(\"--gap\");\nconsole.log(gap);",
        "خروجی: 1rem",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "javascript");

    add(1462,
        "Updating CSS with JavaScript",
        "در این درس «Updating CSS with JavaScript» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["Updating CSS with JavaScript: CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "Updating CSS with JavaScript: ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "// Updating CSS with JavaScript\nconst sheet = document.styleSheets[0];\nsheet.insertRule(\".highlight { color: #2563eb; }\", sheet.cssRules.length);\nconst el = document.querySelector(\".card\");\nel.classList.add(\"active\");\nel.style.setProperty(\"--gap\", \"1rem\");\nconst gap = getComputedStyle(el).getPropertyValue(\"--gap\");\nconsole.log(gap);",
        "خروجی: 1rem",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "javascript");

    add(1463,
        "CSS Custom Properties and JavaScript",
        "در این درس «CSS Custom Properties and JavaScript» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["CSS Custom Properties and JavaScript: CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "CSS Custom Properties and JavaScript: ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "// CSS Custom Properties and JavaScript\nconst sheet = document.styleSheets[0];\nsheet.insertRule(\".highlight { color: #2563eb; }\", sheet.cssRules.length);\nconst el = document.querySelector(\".card\");\nel.classList.add(\"active\");\nel.style.setProperty(\"--gap\", \"1rem\");\nconst gap = getComputedStyle(el).getPropertyValue(\"--gap\");\nconsole.log(gap);",
        "خروجی: 1rem",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "javascript");

    add(1464,
        "Browser Inspector",
        "در این درس «Browser Inspector» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["Browser Inspector: CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "Browser Inspector: ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "/* Browser Inspector */\n.highlight {\n  color: #2563eb;\n  font-weight: 600;\n}\n/* element.classList.add(\"highlight\"); */",
        "نتیجه: Browser Inspector با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "css");

    add(1465,
        "Computed Panel",
        "در این درس «Computed Panel» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["Computed Panel: CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "Computed Panel: ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "/* Computed Panel */\n.highlight {\n  color: #2563eb;\n  font-weight: 600;\n}\n/* element.classList.add(\"highlight\"); */",
        "نتیجه: Computed Panel با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "css");

    add(1466,
        "Styles Panel",
        "در این درس «Styles Panel» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["Styles Panel: CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "Styles Panel: ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "/* Styles Panel */\n.highlight {\n  color: #2563eb;\n  font-weight: 600;\n}\n/* element.classList.add(\"highlight\"); */",
        "نتیجه: Styles Panel با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "css");

    add(1467,
        "Layout Panel",
        "در این درس «Layout Panel» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["Layout Panel: CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "Layout Panel: ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "/* Layout Panel */\n.highlight {\n  color: #2563eb;\n  font-weight: 600;\n}\n/* element.classList.add(\"highlight\"); */",
        "نتیجه: Layout Panel با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "css");

    add(1468,
        "Flexbox Inspector",
        "در این درس «Flexbox Inspector» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["Flexbox Inspector: CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "Flexbox Inspector: ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "/* Flexbox Inspector */\n.highlight {\n  color: #2563eb;\n  font-weight: 600;\n}\n/* element.classList.add(\"highlight\"); */",
        "نتیجه: Flexbox Inspector با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "css");

    add(1469,
        "Grid Inspector",
        "در این درس «Grid Inspector» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["Grid Inspector: CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "Grid Inspector: ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "/* Grid Inspector */\n.highlight {\n  color: #2563eb;\n  font-weight: 600;\n}\n/* element.classList.add(\"highlight\"); */",
        "نتیجه: Grid Inspector با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "css");

    add(1470,
        "Animation Inspector",
        "در این درس «Animation Inspector» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["Animation Inspector: CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "Animation Inspector: ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "/* Animation Inspector */\n.highlight {\n  color: #2563eb;\n  font-weight: 600;\n}\n/* element.classList.add(\"highlight\"); */",
        "نتیجه: Animation Inspector با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "css");

    add(1471,
        "CSS Debugging",
        "در این درس «CSS Debugging» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["CSS Debugging: CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "CSS Debugging: ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "/* Inspect computed styles, then isolate the smallest rule that changes behavior. */\n.debug {\n  outline: 1px solid #ef4444;\n}",
        "نتیجه: CSS Debugging در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "css");

    add(1472,
        "CSS Validation",
        "در این درس «CSS Validation» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["CSS Validation: CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "CSS Validation: ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "/* Validate with the W3C CSS Validator or your editor linter. */\n.card {\n  padding: 1rem;\n  border: 1px solid #cbd5e1;\n}",
        "نتیجه: CSS Validation در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "css");

    add(1473,
        "CSS Testing Tools",
        "در این درس «CSS Testing Tools» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["CSS Testing Tools: CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "CSS Testing Tools: ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "/* CSS Testing Tools */\n.highlight {\n  color: #2563eb;\n  font-weight: 600;\n}\n/* element.classList.add(\"highlight\"); */",
        "نتیجه: CSS Testing Tools با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "css");

    add(1474,
        "CSS Debugging Best Practices",
        "در این درس «CSS Debugging Best Practices» را بررسی می‌کنیم. CSSOM و ابزارهای توسعه‌دهندهٔ مرورگر امکان خواندن، تغییر و اشکال‌زدایی استایل‌ها را در زمان اجرا فراهم می‌کنند.",
        ["CSS Debugging Best Practices: CSSOM با اشیایی مانند CSSStyleSheet، CSSRule، CSSStyleDeclaration و StyleSheetList ساختار استایل‌ها را در JavaScript بازنمایی می‌کند.", "CSS Debugging Best Practices: ویژگی‌های style و classList و توابعی مانند getComputedStyle() و insertRule()/deleteRule() تغییر و بازرسی استایل‌ها را ممکن می‌سازند.", "کاربرد عملی: برای اشکال‌زدایی از پنل‌های Elements، Styles، Computed، Layout و Animation استفاده کنید و تغییرات را با JavaScript به‌صورت کنترل‌شده اعمال نمایید."],
        "/* CSS Debugging Best Practices */\n.highlight {\n  color: #2563eb;\n  font-weight: 600;\n}\n/* element.classList.add(\"highlight\"); */",
        "نتیجه: CSS Debugging Best Practices با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "تغییرات درون‌خطی با JavaScript اولویت بالایی دارند و می‌توانند نگهداری را سخت کنند؛ تا حد امکان کلاس‌ها را مدیریت کنید.",
        "css");

})();
