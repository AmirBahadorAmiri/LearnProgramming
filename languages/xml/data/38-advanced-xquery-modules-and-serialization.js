(function () {
    const add = xmlGroup("38. Advanced XQuery, Modules and Serialization");

    add(722,
        "XQuery Prolog",
        "XQuery Prolog: XQuery پیشرفته با prolog، ماژول‌ها، context، map/array، تابع‌های مرتبهٔ بالاتر و serialization پرس‌وجوهای بزرگ را مدیریت می‌کند.",
        ["XQuery Prolog: Prolog شامل اعلان namespace، default namespace، function و variable و import ماژول است و library module با module namespace تعریف می‌شود.", "XQuery Prolog: XQuery 3.1 map/array، window، group by، توابع مرتبهٔ بالاتر، dynamic call و خروجی XML/JSON/update را پشتیبانی می‌کند.", "این درس بخشی از «38. Advanced XQuery, Modules and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xquery version \"3.1\";\ndeclare namespace bk = \"urn:books\";\ndeclare default element namespace \"urn:books\";",
        "Prolog declares version and namespaces",
        "برای پروژه‌های بزرگ، منطق مشترک را در library module قرار بده و خروجی را با گزینه‌های serialization صریح کنترل کن. (تمرین «XQuery Prolog» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(723,
        "Namespace Declarations",
        "Namespace Declarations: XQuery پیشرفته با prolog، ماژول‌ها، context، map/array، تابع‌های مرتبهٔ بالاتر و serialization پرس‌وجوهای بزرگ را مدیریت می‌کند.",
        ["Namespace Declarations: Prolog شامل اعلان namespace، default namespace، function و variable و import ماژول است و library module با module namespace تعریف می‌شود.", "Namespace Declarations: XQuery 3.1 map/array، window، group by، توابع مرتبهٔ بالاتر، dynamic call و خروجی XML/JSON/update را پشتیبانی می‌کند.", "این درس بخشی از «38. Advanced XQuery, Modules and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "declare namespace bk = \"urn:books\";\ndeclare default function namespace \"http://www.w3.org/2005/xpath-functions\";\n<bk:book />",
        "<bk:book/>",
        "برای پروژه‌های بزرگ، منطق مشترک را در library module قرار بده و خروجی را با گزینه‌های serialization صریح کنترل کن. (تمرین «Namespace Declarations» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(724,
        "Default Namespace Declarations",
        "Default Namespace Declarations: XQuery پیشرفته با prolog، ماژول‌ها، context، map/array، تابع‌های مرتبهٔ بالاتر و serialization پرس‌وجوهای بزرگ را مدیریت می‌کند.",
        ["Default Namespace Declarations: Prolog شامل اعلان namespace، default namespace، function و variable و import ماژول است و library module با module namespace تعریف می‌شود.", "Default Namespace Declarations: XQuery 3.1 map/array، window، group by، توابع مرتبهٔ بالاتر، dynamic call و خروجی XML/JSON/update را پشتیبانی می‌کند.", "این درس بخشی از «38. Advanced XQuery, Modules and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "declare namespace bk = \"urn:books\";\ndeclare default function namespace \"http://www.w3.org/2005/xpath-functions\";\n<bk:book />",
        "<bk:book/>",
        "برای پروژه‌های بزرگ، منطق مشترک را در library module قرار بده و خروجی را با گزینه‌های serialization صریح کنترل کن. (تمرین «Default Namespace Declarations» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(725,
        "Function Declarations",
        "Function Declarations: XQuery پیشرفته با prolog، ماژول‌ها، context، map/array، تابع‌های مرتبهٔ بالاتر و serialization پرس‌وجوهای بزرگ را مدیریت می‌کند.",
        ["Function Declarations: Prolog شامل اعلان namespace، default namespace، function و variable و import ماژول است و library module با module namespace تعریف می‌شود.", "Function Declarations: XQuery 3.1 map/array، window، group by، توابع مرتبهٔ بالاتر، dynamic call و خروجی XML/JSON/update را پشتیبانی می‌کند.", "این درس بخشی از «38. Advanced XQuery, Modules and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "declare function local:square($n as xs:integer) as xs:integer { $n * $n };\nlocal:square(5)",
        "25",
        "برای پروژه‌های بزرگ، منطق مشترک را در library module قرار بده و خروجی را با گزینه‌های serialization صریح کنترل کن. (تمرین «Function Declarations» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(726,
        "Variable Declarations",
        "Variable Declarations: XQuery پیشرفته با prolog، ماژول‌ها، context، map/array، تابع‌های مرتبهٔ بالاتر و serialization پرس‌وجوهای بزرگ را مدیریت می‌کند.",
        ["Variable Declarations: Prolog شامل اعلان namespace، default namespace، function و variable و import ماژول است و library module با module namespace تعریف می‌شود.", "Variable Declarations: XQuery 3.1 map/array، window، group by، توابع مرتبهٔ بالاتر، dynamic call و خروجی XML/JSON/update را پشتیبانی می‌کند.", "این درس بخشی از «38. Advanced XQuery, Modules and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "declare variable $site := 'LearnProgramming';\n$site",
        "LearnProgramming",
        "برای پروژه‌های بزرگ، منطق مشترک را در library module قرار بده و خروجی را با گزینه‌های serialization صریح کنترل کن. (تمرین «Variable Declarations» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(727,
        "Module Imports",
        "Module Imports: XQuery پیشرفته با prolog، ماژول‌ها، context، map/array، تابع‌های مرتبهٔ بالاتر و serialization پرس‌وجوهای بزرگ را مدیریت می‌کند.",
        ["Module Imports: Prolog شامل اعلان namespace، default namespace، function و variable و import ماژول است و library module با module namespace تعریف می‌شود.", "Module Imports: XQuery 3.1 map/array، window، group by، توابع مرتبهٔ بالاتر، dynamic call و خروجی XML/JSON/update را پشتیبانی می‌کند.", "این درس بخشی از «38. Advanced XQuery, Modules and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "import module namespace util = \"urn:example:util\" at \"util.xqm\";\nutil:greet('Ali')",
        "Hello Ali",
        "برای پروژه‌های بزرگ، منطق مشترک را در library module قرار بده و خروجی را با گزینه‌های serialization صریح کنترل کن. (تمرین «Module Imports» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(728,
        "Library Modules",
        "Library Modules: XQuery پیشرفته با prolog، ماژول‌ها، context، map/array، تابع‌های مرتبهٔ بالاتر و serialization پرس‌وجوهای بزرگ را مدیریت می‌کند.",
        ["Library Modules: Prolog شامل اعلان namespace، default namespace، function و variable و import ماژول است و library module با module namespace تعریف می‌شود.", "Library Modules: XQuery 3.1 map/array، window، group by، توابع مرتبهٔ بالاتر، dynamic call و خروجی XML/JSON/update را پشتیبانی می‌کند.", "این درس بخشی از «38. Advanced XQuery, Modules and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "module namespace util = \"urn:example:util\";\ndeclare function util:greet($name as xs:string) as xs:string { concat('Hello ', $name) };",
        "Library module exports util:greet",
        "برای پروژه‌های بزرگ، منطق مشترک را در library module قرار بده و خروجی را با گزینه‌های serialization صریح کنترل کن. (تمرین «Library Modules» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(729,
        "Module Namespaces",
        "Module Namespaces: XQuery پیشرفته با prolog، ماژول‌ها، context، map/array، تابع‌های مرتبهٔ بالاتر و serialization پرس‌وجوهای بزرگ را مدیریت می‌کند.",
        ["Module Namespaces: Prolog شامل اعلان namespace، default namespace، function و variable و import ماژول است و library module با module namespace تعریف می‌شود.", "Module Namespaces: XQuery 3.1 map/array، window، group by، توابع مرتبهٔ بالاتر، dynamic call و خروجی XML/JSON/update را پشتیبانی می‌کند.", "این درس بخشی از «38. Advanced XQuery, Modules and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "import module namespace util = \"urn:example:util\" at \"util.xqm\";\nutil:greet('Ali')",
        "Hello Ali",
        "برای پروژه‌های بزرگ، منطق مشترک را در library module قرار بده و خروجی را با گزینه‌های serialization صریح کنترل کن. (تمرین «Module Namespaces» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(730,
        "Context Item",
        "Context Item: XQuery پیشرفته با prolog، ماژول‌ها، context، map/array، تابع‌های مرتبهٔ بالاتر و serialization پرس‌وجوهای بزرگ را مدیریت می‌کند.",
        ["Context Item: Prolog شامل اعلان namespace، default namespace، function و variable و import ماژول است و library module با module namespace تعریف می‌شود.", "Context Item: XQuery 3.1 map/array، window، group by، توابع مرتبهٔ بالاتر، dynamic call و خروجی XML/JSON/update را پشتیبانی می‌کند.", "این درس بخشی از «38. Advanced XQuery, Modules and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "(1, 2, 3)[. > 1]",
        "(2, 3)",
        "برای پروژه‌های بزرگ، منطق مشترک را در library module قرار بده و خروجی را با گزینه‌های serialization صریح کنترل کن. (تمرین «Context Item» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(731,
        "Static and Dynamic Context",
        "Static and Dynamic Context: XQuery پیشرفته با prolog، ماژول‌ها، context، map/array، تابع‌های مرتبهٔ بالاتر و serialization پرس‌وجوهای بزرگ را مدیریت می‌کند.",
        ["Static and Dynamic Context: Prolog شامل اعلان namespace، default namespace، function و variable و import ماژول است و library module با module namespace تعریف می‌شود.", "Static and Dynamic Context: XQuery 3.1 map/array، window، group by، توابع مرتبهٔ بالاتر، dynamic call و خروجی XML/JSON/update را پشتیبانی می‌کند.", "این درس بخشی از «38. Advanced XQuery, Modules and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "declare context item := doc('books.xml');\n//book/title",
        "Titles using the declared context item",
        "برای پروژه‌های بزرگ، منطق مشترک را در library module قرار بده و خروجی را با گزینه‌های serialization صریح کنترل کن. (تمرین «Static and Dynamic Context» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(732,
        "Maps in XQuery 3.1",
        "Maps in XQuery 3.1: XQuery پیشرفته با prolog، ماژول‌ها، context، map/array، تابع‌های مرتبهٔ بالاتر و serialization پرس‌وجوهای بزرگ را مدیریت می‌کند.",
        ["Maps in XQuery 3.1: Prolog شامل اعلان namespace، default namespace، function و variable و import ماژول است و library module با module namespace تعریف می‌شود.", "Maps in XQuery 3.1: XQuery 3.1 map/array، window، group by، توابع مرتبهٔ بالاتر، dynamic call و خروجی XML/JSON/update را پشتیبانی می‌کند.", "این درس بخشی از «38. Advanced XQuery, Modules and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "let $m := map { 'name': 'XML', 'count': 3 }\nreturn $m?name",
        "XML",
        "برای پروژه‌های بزرگ، منطق مشترک را در library module قرار بده و خروجی را با گزینه‌های serialization صریح کنترل کن. (تمرین «Maps in XQuery 3.1» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(733,
        "Arrays in XQuery 3.1",
        "Arrays in XQuery 3.1: XQuery پیشرفته با prolog، ماژول‌ها، context، map/array، تابع‌های مرتبهٔ بالاتر و serialization پرس‌وجوهای بزرگ را مدیریت می‌کند.",
        ["Arrays in XQuery 3.1: Prolog شامل اعلان namespace، default namespace، function و variable و import ماژول است و library module با module namespace تعریف می‌شود.", "Arrays in XQuery 3.1: XQuery 3.1 map/array، window، group by، توابع مرتبهٔ بالاتر، dynamic call و خروجی XML/JSON/update را پشتیبانی می‌کند.", "این درس بخشی از «38. Advanced XQuery, Modules and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "let $a := [10, 20, 30]\nreturn $a(2)",
        "20",
        "برای پروژه‌های بزرگ، منطق مشترک را در library module قرار بده و خروجی را با گزینه‌های serialization صریح کنترل کن. (تمرین «Arrays in XQuery 3.1» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(734,
        "Higher-Order Functions",
        "Higher-Order Functions: XQuery پیشرفته با prolog، ماژول‌ها، context، map/array، تابع‌های مرتبهٔ بالاتر و serialization پرس‌وجوهای بزرگ را مدیریت می‌کند.",
        ["Higher-Order Functions: Prolog شامل اعلان namespace، default namespace، function و variable و import ماژول است و library module با module namespace تعریف می‌شود.", "Higher-Order Functions: XQuery 3.1 map/array، window، group by، توابع مرتبهٔ بالاتر، dynamic call و خروجی XML/JSON/update را پشتیبانی می‌کند.", "این درس بخشی از «38. Advanced XQuery, Modules and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "let $f := upper-case#1\nreturn $f('xml')",
        "XML",
        "برای پروژه‌های بزرگ، منطق مشترک را در library module قرار بده و خروجی را با گزینه‌های serialization صریح کنترل کن. (تمرین «Higher-Order Functions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(735,
        "Function Items",
        "Function Items: XQuery پیشرفته با prolog، ماژول‌ها، context، map/array، تابع‌های مرتبهٔ بالاتر و serialization پرس‌وجوهای بزرگ را مدیریت می‌کند.",
        ["Function Items: Prolog شامل اعلان namespace، default namespace، function و variable و import ماژول است و library module با module namespace تعریف می‌شود.", "Function Items: XQuery 3.1 map/array، window، group by، توابع مرتبهٔ بالاتر، dynamic call و خروجی XML/JSON/update را پشتیبانی می‌کند.", "این درس بخشی از «38. Advanced XQuery, Modules and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "let $f := upper-case#1\nreturn $f('xml')",
        "XML",
        "برای پروژه‌های بزرگ، منطق مشترک را در library module قرار بده و خروجی را با گزینه‌های serialization صریح کنترل کن. (تمرین «Function Items» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(736,
        "Dynamic Function Calls",
        "Dynamic Function Calls: XQuery پیشرفته با prolog، ماژول‌ها، context، map/array، تابع‌های مرتبهٔ بالاتر و serialization پرس‌وجوهای بزرگ را مدیریت می‌کند.",
        ["Dynamic Function Calls: Prolog شامل اعلان namespace، default namespace، function و variable و import ماژول است و library module با module namespace تعریف می‌شود.", "Dynamic Function Calls: XQuery 3.1 map/array، window، group by، توابع مرتبهٔ بالاتر، dynamic call و خروجی XML/JSON/update را پشتیبانی می‌کند.", "این درس بخشی از «38. Advanced XQuery, Modules and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "let $f := function($x) { $x * 2 }\nreturn $f(21)",
        "42",
        "برای پروژه‌های بزرگ، منطق مشترک را در library module قرار بده و خروجی را با گزینه‌های serialization صریح کنترل کن. (تمرین «Dynamic Function Calls» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(737,
        "Windowing Expressions",
        "Windowing Expressions: XQuery پیشرفته با prolog، ماژول‌ها، context، map/array، تابع‌های مرتبهٔ بالاتر و serialization پرس‌وجوهای بزرگ را مدیریت می‌کند.",
        ["Windowing Expressions: Prolog شامل اعلان namespace، default namespace، function و variable و import ماژول است و library module با module namespace تعریف می‌شود.", "Windowing Expressions: XQuery 3.1 map/array، window، group by، توابع مرتبهٔ بالاتر، dynamic call و خروجی XML/JSON/update را پشتیبانی می‌کند.", "این درس بخشی از «38. Advanced XQuery, Modules and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "for tumbling window $w in (1, 2, 3, 4, 5)\nstart at $s when $s mod 2 = 1\nend at $e when $e mod 2 = 0\nreturn sum($w)",
        "(3, 7, 5)",
        "برای پروژه‌های بزرگ، منطق مشترک را در library module قرار بده و خروجی را با گزینه‌های serialization صریح کنترل کن. (تمرین «Windowing Expressions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(738,
        "Grouping and Ordering",
        "Grouping and Ordering: XQuery پیشرفته با prolog، ماژول‌ها، context، map/array، تابع‌های مرتبهٔ بالاتر و serialization پرس‌وجوهای بزرگ را مدیریت می‌کند.",
        ["Grouping and Ordering: Prolog شامل اعلان namespace، default namespace، function و variable و import ماژول است و library module با module namespace تعریف می‌شود.", "Grouping and Ordering: XQuery 3.1 map/array، window، group by، توابع مرتبهٔ بالاتر، dynamic call و خروجی XML/JSON/update را پشتیبانی می‌کند.", "این درس بخشی از «38. Advanced XQuery, Modules and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "for $b in doc('books.xml')//book\ngroup by $cat := $b/category\norder by $cat\nreturn <group name=\"{$cat}\">{count($b)}</group>",
        "One group element per category with counts",
        "برای پروژه‌های بزرگ، منطق مشترک را در library module قرار بده و خروجی را با گزینه‌های serialization صریح کنترل کن. (تمرین «Grouping and Ordering» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(739,
        "XQuery Serialization",
        "XQuery Serialization: XQuery پیشرفته با prolog، ماژول‌ها، context، map/array، تابع‌های مرتبهٔ بالاتر و serialization پرس‌وجوهای بزرگ را مدیریت می‌کند.",
        ["XQuery Serialization: Prolog شامل اعلان namespace، default namespace، function و variable و import ماژول است و library module با module namespace تعریف می‌شود.", "XQuery Serialization: XQuery 3.1 map/array، window، group by، توابع مرتبهٔ بالاتر، dynamic call و خروجی XML/JSON/update را پشتیبانی می‌کند.", "این درس بخشی از «38. Advanced XQuery, Modules and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "declare option output:method \"xml\";\ndeclare option output:indent \"yes\";\n<result><ok>true</ok></result>",
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<result>\n  <ok>true</ok>\n</result>",
        "برای پروژه‌های بزرگ، منطق مشترک را در library module قرار بده و خروجی را با گزینه‌های serialization صریح کنترل کن. (تمرین «XQuery Serialization» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(740,
        "XML and JSON Output",
        "XML and JSON Output: XQuery پیشرفته با prolog، ماژول‌ها، context، map/array، تابع‌های مرتبهٔ بالاتر و serialization پرس‌وجوهای بزرگ را مدیریت می‌کند.",
        ["XML and JSON Output: Prolog شامل اعلان namespace، default namespace، function و variable و import ماژول است و library module با module namespace تعریف می‌شود.", "XML and JSON Output: XQuery 3.1 map/array، window، group by، توابع مرتبهٔ بالاتر، dynamic call و خروجی XML/JSON/update را پشتیبانی می‌کند.", "این درس بخشی از «38. Advanced XQuery, Modules and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "serialize(map { 'name': 'XML', 'count': 3 }, map { 'method': 'json', 'indent': true() })",
        "{\n  \"name\": \"XML\",\n  \"count\": 3\n}",
        "برای پروژه‌های بزرگ، منطق مشترک را در library module قرار بده و خروجی را با گزینه‌های serialization صریح کنترل کن. (تمرین «XML and JSON Output» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(741,
        "XQuery Update Facility and Processor Extensions",
        "XQuery Update Facility and Processor Extensions: XQuery پیشرفته با prolog، ماژول‌ها، context، map/array، تابع‌های مرتبهٔ بالاتر و serialization پرس‌وجوهای بزرگ را مدیریت می‌کند.",
        ["XQuery Update Facility and Processor Extensions: Prolog شامل اعلان namespace، default namespace، function و variable و import ماژول است و library module با module namespace تعریف می‌شود.", "XQuery Update Facility and Processor Extensions: XQuery 3.1 map/array، window، group by، توابع مرتبهٔ بالاتر، dynamic call و خروجی XML/JSON/update را پشتیبانی می‌کند.", "این درس بخشی از «38. Advanced XQuery, Modules and Serialization» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "copy $c := doc('books.xml')\nmodify insert node <book id=\"b2\"><title>XQuery</title></book> into $c/library\nreturn $c",
        "Returns a copy of books.xml with the inserted book",
        "برای پروژه‌های بزرگ، منطق مشترک را در library module قرار بده و خروجی را با گزینه‌های serialization صریح کنترل کن. (تمرین «XQuery Update Facility and Processor Extensions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

})();
