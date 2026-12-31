(function () {
    const add = cppGroup("34. Regular Expressions and Text Processing");

    add(935,
        "Regular Expressions",
        "در این درس «Regular Expressions» را بررسی می‌کنیم؛ عبارات منظم و ابزارهای پردازش متن برای اعتبارسنجی و تبدیل رشته‌ها به کار می‌روند.",
        ["Regular Expressions: std::regex توابع match، search، replace و iteratorهای regex را فراهم می‌کند.", "Regular Expressions: locale، character traits و پشتیبانی Unicode/UTF-8 جنبه‌های پیشرفتهٔ متن هستند.", "کاربرد عملی: برای متن‌های ساده از عملیات مستقیم رشته و برای الگوهای پیچیده از regex استفاده کنید."],
        "#include <iostream>\n#include <regex>\n#include <string>\n\nint main() {\n    std::regex pattern(\"[0-9]+\");\n    std::cout << std::regex_match(std::string(\"123\"), pattern);\n}\n",
        "1",
        "از regexهای بسیار پیچیده یا بازگشتی در ورودی نامعتبر پرهیز کنید.",
        "cpp");

    add(936,
        "<regex> Header",
        "در این درس «<regex> Header» را بررسی می‌کنیم؛ عبارات منظم و ابزارهای پردازش متن برای اعتبارسنجی و تبدیل رشته‌ها به کار می‌روند.",
        ["<regex> Header: std::regex توابع match، search، replace و iteratorهای regex را فراهم می‌کند.", "<regex> Header: locale، character traits و پشتیبانی Unicode/UTF-8 جنبه‌های پیشرفتهٔ متن هستند.", "کاربرد عملی: برای متن‌های ساده از عملیات مستقیم رشته و برای الگوهای پیچیده از regex استفاده کنید."],
        "#include <iostream>\n#include <regex>\n#include <string>\n\nint main() {\n    std::regex pattern(\"a+\");\n    std::cout << std::regex_match(std::string(\"aaa\"), pattern);\n}\n",
        "1",
        "از regexهای بسیار پیچیده یا بازگشتی در ورودی نامعتبر پرهیز کنید.",
        "cpp");

    add(937,
        "std::regex",
        "در این درس «std::regex» را بررسی می‌کنیم؛ عبارات منظم و ابزارهای پردازش متن برای اعتبارسنجی و تبدیل رشته‌ها به کار می‌روند.",
        ["std::regex: std::regex توابع match، search، replace و iteratorهای regex را فراهم می‌کند.", "std::regex: locale، character traits و پشتیبانی Unicode/UTF-8 جنبه‌های پیشرفتهٔ متن هستند.", "کاربرد عملی: برای متن‌های ساده از عملیات مستقیم رشته و برای الگوهای پیچیده از regex استفاده کنید."],
        "#include <iostream>\n#include <regex>\n#include <string>\n\nint main() {\n    std::regex pattern(\"\\\\d+\");\n    std::cout << std::regex_search(std::string(\"abc123\"), pattern);\n}\n",
        "1",
        "از regexهای بسیار پیچیده یا بازگشتی در ورودی نامعتبر پرهیز کنید.",
        "cpp");

    add(938,
        "std::regex_match",
        "در این درس «std::regex_match» را بررسی می‌کنیم؛ عبارات منظم و ابزارهای پردازش متن برای اعتبارسنجی و تبدیل رشته‌ها به کار می‌روند.",
        ["std::regex_match: std::regex توابع match، search، replace و iteratorهای regex را فراهم می‌کند.", "std::regex_match: locale، character traits و پشتیبانی Unicode/UTF-8 جنبه‌های پیشرفتهٔ متن هستند.", "کاربرد عملی: برای متن‌های ساده از عملیات مستقیم رشته و برای الگوهای پیچیده از regex استفاده کنید."],
        "#include <iostream>\n#include <regex>\n#include <string>\n\nint main() {\n    std::regex pattern(\"[a-z]+\");\n    std::cout << std::boolalpha << std::regex_match(std::string(\"hello\"), pattern);\n}\n",
        "true",
        "از regexهای بسیار پیچیده یا بازگشتی در ورودی نامعتبر پرهیز کنید.",
        "cpp");

    add(939,
        "std::regex_search",
        "در این درس «std::regex_search» را بررسی می‌کنیم؛ عبارات منظم و ابزارهای پردازش متن برای اعتبارسنجی و تبدیل رشته‌ها به کار می‌روند.",
        ["std::regex_search: std::regex توابع match، search، replace و iteratorهای regex را فراهم می‌کند.", "std::regex_search: locale، character traits و پشتیبانی Unicode/UTF-8 جنبه‌های پیشرفتهٔ متن هستند.", "کاربرد عملی: برای متن‌های ساده از عملیات مستقیم رشته و برای الگوهای پیچیده از regex استفاده کنید."],
        "#include <iostream>\n#include <regex>\n#include <string>\n\nint main() {\n    std::regex pattern(\"\\\\d+\");\n    std::smatch match;\n    std::string text = \"order 42\";\n    std::regex_search(text, match, pattern);\n    std::cout << match.str();\n}\n",
        "42",
        "از regexهای بسیار پیچیده یا بازگشتی در ورودی نامعتبر پرهیز کنید.",
        "cpp");

    add(940,
        "std::regex_replace",
        "در این درس «std::regex_replace» را بررسی می‌کنیم؛ عبارات منظم و ابزارهای پردازش متن برای اعتبارسنجی و تبدیل رشته‌ها به کار می‌روند.",
        ["std::regex_replace: std::regex توابع match، search، replace و iteratorهای regex را فراهم می‌کند.", "std::regex_replace: locale، character traits و پشتیبانی Unicode/UTF-8 جنبه‌های پیشرفتهٔ متن هستند.", "کاربرد عملی: برای متن‌های ساده از عملیات مستقیم رشته و برای الگوهای پیچیده از regex استفاده کنید."],
        "#include <iostream>\n#include <regex>\n#include <string>\n\nint main() {\n    std::string text = \"cat dog cat\";\n    std::cout << std::regex_replace(text, std::regex(\"cat\"), \"bird\");\n}\n",
        "bird dog bird",
        "از regexهای بسیار پیچیده یا بازگشتی در ورودی نامعتبر پرهیز کنید.",
        "cpp");

    add(941,
        "Regex Syntax",
        "در این درس «Regex Syntax» را بررسی می‌کنیم؛ عبارات منظم و ابزارهای پردازش متن برای اعتبارسنجی و تبدیل رشته‌ها به کار می‌روند.",
        ["Regex Syntax: std::regex توابع match، search، replace و iteratorهای regex را فراهم می‌کند.", "Regex Syntax: locale، character traits و پشتیبانی Unicode/UTF-8 جنبه‌های پیشرفتهٔ متن هستند.", "کاربرد عملی: برای متن‌های ساده از عملیات مستقیم رشته و برای الگوهای پیچیده از regex استفاده کنید."],
        "#include <iostream>\n#include <regex>\n#include <string>\n\nint main() {\n    std::regex pattern(\"^[A-Z][a-z]+$\");\n    std::cout << std::boolalpha << std::regex_match(std::string(\"Hello\"), pattern);\n}\n",
        "true",
        "از regexهای بسیار پیچیده یا بازگشتی در ورودی نامعتبر پرهیز کنید.",
        "cpp");

    add(942,
        "Regex Flags",
        "در این درس «Regex Flags» را بررسی می‌کنیم؛ عبارات منظم و ابزارهای پردازش متن برای اعتبارسنجی و تبدیل رشته‌ها به کار می‌روند.",
        ["Regex Flags: std::regex توابع match، search، replace و iteratorهای regex را فراهم می‌کند.", "Regex Flags: locale، character traits و پشتیبانی Unicode/UTF-8 جنبه‌های پیشرفتهٔ متن هستند.", "کاربرد عملی: برای متن‌های ساده از عملیات مستقیم رشته و برای الگوهای پیچیده از regex استفاده کنید."],
        "#include <iostream>\n#include <regex>\n#include <string>\n\nint main() {\n    std::regex pattern(\"abc\", std::regex::icase);\n    std::cout << std::regex_match(std::string(\"ABC\"), pattern);\n}\n",
        "1",
        "از regexهای بسیار پیچیده یا بازگشتی در ورودی نامعتبر پرهیز کنید.",
        "cpp");

    add(943,
        "Regex Iterators",
        "در این درس «Regex Iterators» را بررسی می‌کنیم؛ عبارات منظم و ابزارهای پردازش متن برای اعتبارسنجی و تبدیل رشته‌ها به کار می‌روند.",
        ["Regex Iterators: std::regex توابع match، search، replace و iteratorهای regex را فراهم می‌کند.", "Regex Iterators: locale، character traits و پشتیبانی Unicode/UTF-8 جنبه‌های پیشرفتهٔ متن هستند.", "کاربرد عملی: برای متن‌های ساده از عملیات مستقیم رشته و برای الگوهای پیچیده از regex استفاده کنید."],
        "#include <iostream>\n#include <regex>\n#include <string>\n\nint main() {\n    std::string text = \"one 22 three 44\";\n    std::regex pattern(\"\\\\d+\");\n    std::sregex_iterator begin(text.begin(), text.end(), pattern);\n    std::sregex_iterator end;\n    for (auto it = begin; it != end; ++it) std::cout << it->str();\n}\n",
        "2244",
        "از regexهای بسیار پیچیده یا بازگشتی در ورودی نامعتبر پرهیز کنید.",
        "cpp");

    add(944,
        "Match Results",
        "در این درس «Match Results» را بررسی می‌کنیم؛ عبارات منظم و ابزارهای پردازش متن برای اعتبارسنجی و تبدیل رشته‌ها به کار می‌روند.",
        ["Match Results: std::regex توابع match، search، replace و iteratorهای regex را فراهم می‌کند.", "Match Results: locale، character traits و پشتیبانی Unicode/UTF-8 جنبه‌های پیشرفتهٔ متن هستند.", "کاربرد عملی: برای متن‌های ساده از عملیات مستقیم رشته و برای الگوهای پیچیده از regex استفاده کنید."],
        "#include <iostream>\n#include <regex>\n#include <string>\n\nint main() {\n    std::smatch match;\n    std::string text = \"value=42\";\n    std::regex_search(text, match, std::regex(\"value=(\\\\d+)\"));\n    std::cout << match[1].str();\n}\n",
        "42",
        "از regexهای بسیار پیچیده یا بازگشتی در ورودی نامعتبر پرهیز کنید.",
        "cpp");

    add(945,
        "Submatches",
        "در این درس «Submatches» را بررسی می‌کنیم؛ عبارات منظم و ابزارهای پردازش متن برای اعتبارسنجی و تبدیل رشته‌ها به کار می‌روند.",
        ["Submatches: std::regex توابع match، search، replace و iteratorهای regex را فراهم می‌کند.", "Submatches: locale، character traits و پشتیبانی Unicode/UTF-8 جنبه‌های پیشرفتهٔ متن هستند.", "کاربرد عملی: برای متن‌های ساده از عملیات مستقیم رشته و برای الگوهای پیچیده از regex استفاده کنید."],
        "#include <iostream>\n#include <regex>\n#include <string>\n\nint main() {\n    std::smatch match;\n    std::string text = \"2024-05-06\";\n    std::regex_search(text, match, std::regex(\"(\\\\d{4})-(\\\\d{2})\"));\n    std::cout << match[1].str() << \"/\" << match[2].str();\n}\n",
        "2024/05",
        "از regexهای بسیار پیچیده یا بازگشتی در ورودی نامعتبر پرهیز کنید.",
        "cpp");

    add(946,
        "Character Classification",
        "در این درس «Character Classification» را بررسی می‌کنیم؛ عبارات منظم و ابزارهای پردازش متن برای اعتبارسنجی و تبدیل رشته‌ها به کار می‌روند.",
        ["Character Classification: std::regex توابع match، search، replace و iteratorهای regex را فراهم می‌کند.", "Character Classification: locale، character traits و پشتیبانی Unicode/UTF-8 جنبه‌های پیشرفتهٔ متن هستند.", "کاربرد عملی: برای متن‌های ساده از عملیات مستقیم رشته و برای الگوهای پیچیده از regex استفاده کنید."],
        "// Focus: Character Classification\n#include <iostream>\n#include <cctype>\n\nint main() {\n    std::cout << std::boolalpha << (std::isalpha('A') != 0);\n}\n",
        "true",
        "از regexهای بسیار پیچیده یا بازگشتی در ورودی نامعتبر پرهیز کنید.",
        "cpp");

    add(947,
        "Locale",
        "در این درس «Locale» را بررسی می‌کنیم؛ عبارات منظم و ابزارهای پردازش متن برای اعتبارسنجی و تبدیل رشته‌ها به کار می‌روند.",
        ["Locale: std::regex توابع match، search، replace و iteratorهای regex را فراهم می‌کند.", "Locale: locale، character traits و پشتیبانی Unicode/UTF-8 جنبه‌های پیشرفتهٔ متن هستند.", "کاربرد عملی: برای متن‌های ساده از عملیات مستقیم رشته و برای الگوهای پیچیده از regex استفاده کنید."],
        "#include <iostream>\n#include <locale>\n\nint main() {\n    std::cout << (std::locale::classic().name()[0] == 'C');\n}\n",
        "1",
        "از regexهای بسیار پیچیده یا بازگشتی در ورودی نامعتبر پرهیز کنید.",
        "cpp");

    add(948,
        "std::locale",
        "در این درس «std::locale» را بررسی می‌کنیم؛ عبارات منظم و ابزارهای پردازش متن برای اعتبارسنجی و تبدیل رشته‌ها به کار می‌روند.",
        ["std::locale: std::regex توابع match، search، replace و iteratorهای regex را فراهم می‌کند.", "std::locale: locale، character traits و پشتیبانی Unicode/UTF-8 جنبه‌های پیشرفتهٔ متن هستند.", "کاربرد عملی: برای متن‌های ساده از عملیات مستقیم رشته و برای الگوهای پیچیده از regex استفاده کنید."],
        "#include <iostream>\n#include <locale>\n\nint main() {\n    std::locale loc = std::locale::classic();\n    std::cout << loc.name();\n}\n",
        "C",
        "از regexهای بسیار پیچیده یا بازگشتی در ورودی نامعتبر پرهیز کنید.",
        "cpp");

    add(949,
        "Character Traits",
        "در این درس «Character Traits» را بررسی می‌کنیم؛ عبارات منظم و ابزارهای پردازش متن برای اعتبارسنجی و تبدیل رشته‌ها به کار می‌روند.",
        ["Character Traits: std::regex توابع match، search، replace و iteratorهای regex را فراهم می‌کند.", "Character Traits: locale، character traits و پشتیبانی Unicode/UTF-8 جنبه‌های پیشرفتهٔ متن هستند.", "کاربرد عملی: برای متن‌های ساده از عملیات مستقیم رشته و برای الگوهای پیچیده از regex استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::char_traits<char>::length(\"hello\");\n    std::cout << std::char_traits<char>::length(\"hello\");\n}\n",
        "5",
        "از regexهای بسیار پیچیده یا بازگشتی در ورودی نامعتبر پرهیز کنید.",
        "cpp");

    add(950,
        "Wide Character Processing",
        "در این درس «Wide Character Processing» را بررسی می‌کنیم؛ عبارات منظم و ابزارهای پردازش متن برای اعتبارسنجی و تبدیل رشته‌ها به کار می‌روند.",
        ["Wide Character Processing: std::regex توابع match، search، replace و iteratorهای regex را فراهم می‌کند.", "Wide Character Processing: locale، character traits و پشتیبانی Unicode/UTF-8 جنبه‌های پیشرفتهٔ متن هستند.", "کاربرد عملی: برای متن‌های ساده از عملیات مستقیم رشته و برای الگوهای پیچیده از regex استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::wstring text = L\"wide\";\n    std::wcout << text.size();\n}\n",
        "4",
        "از regexهای بسیار پیچیده یا بازگشتی در ورودی نامعتبر پرهیز کنید.",
        "cpp");

    add(951,
        "Unicode Character Types",
        "در این درس «Unicode Character Types» را بررسی می‌کنیم؛ عبارات منظم و ابزارهای پردازش متن برای اعتبارسنجی و تبدیل رشته‌ها به کار می‌روند.",
        ["Unicode Character Types: std::regex توابع match، search، replace و iteratorهای regex را فراهم می‌کند.", "Unicode Character Types: locale، character traits و پشتیبانی Unicode/UTF-8 جنبه‌های پیشرفتهٔ متن هستند.", "کاربرد عملی: برای متن‌های ساده از عملیات مستقیم رشته و برای الگوهای پیچیده از regex استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    char16_t ch = u'A';\n    char32_t cp = U'A';\n    std::cout << static_cast<int>(ch + cp);\n}\n",
        "130",
        "از regexهای بسیار پیچیده یا بازگشتی در ورودی نامعتبر پرهیز کنید.",
        "cpp");

    add(952,
        "UTF-8 Text Handling",
        "در این درس «UTF-8 Text Handling» را بررسی می‌کنیم؛ عبارات منظم و ابزارهای پردازش متن برای اعتبارسنجی و تبدیل رشته‌ها به کار می‌روند.",
        ["UTF-8 Text Handling: std::regex توابع match، search، replace و iteratorهای regex را فراهم می‌کند.", "UTF-8 Text Handling: locale، character traits و پشتیبانی Unicode/UTF-8 جنبه‌های پیشرفتهٔ متن هستند.", "کاربرد عملی: برای متن‌های ساده از عملیات مستقیم رشته و برای الگوهای پیچیده از regex استفاده کنید."],
        "// Focus: UTF-8 Text Handling\n#include <iostream>\n#include <string>\n\nint main() {\n    std::u8string utf8 = u8\"سلام\";\n    std::cout << utf8.size();\n}\n",
        "8",
        "از regexهای بسیار پیچیده یا بازگشتی در ورودی نامعتبر پرهیز کنید.",
        "cpp");

    add(953,
        "Text Encoding Concepts",
        "در این درس «Text Encoding Concepts» را بررسی می‌کنیم؛ عبارات منظم و ابزارهای پردازش متن برای اعتبارسنجی و تبدیل رشته‌ها به کار می‌روند.",
        ["Text Encoding Concepts: std::regex توابع match، search، replace و iteratorهای regex را فراهم می‌کند.", "Text Encoding Concepts: locale، character traits و پشتیبانی Unicode/UTF-8 جنبه‌های پیشرفتهٔ متن هستند.", "کاربرد عملی: برای متن‌های ساده از عملیات مستقیم رشته و برای الگوهای پیچیده از regex استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::string ascii = \"hello\";\n    std::cout << ascii.size();\n}\n",
        "5",
        "از regexهای بسیار پیچیده یا بازگشتی در ورودی نامعتبر پرهیز کنید.",
        "cpp");

    add(954,
        "std::text_encoding",
        "در این درس «std::text_encoding» را بررسی می‌کنیم؛ عبارات منظم و ابزارهای پردازش متن برای اعتبارسنجی و تبدیل رشته‌ها به کار می‌روند.",
        ["std::text_encoding: std::regex توابع match، search، replace و iteratorهای regex را فراهم می‌کند.", "std::text_encoding: locale، character traits و پشتیبانی Unicode/UTF-8 جنبه‌های پیشرفتهٔ متن هستند.", "کاربرد عملی: برای متن‌های ساده از عملیات مستقیم رشته و برای الگوهای پیچیده از regex استفاده کنید."],
        "#include <text_encoding>\n#include <iostream>\nint main() {\n    std::text_encoding encoding = std::text_encoding::literal();\n    std::cout << encoding.name();\n}\n",
        "prints the literal character encoding name",
        "از regexهای بسیار پیچیده یا بازگشتی در ورودی نامعتبر پرهیز کنید.",
        "cpp");

    add(955,
        "Text Processing Best Practices",
        "در این درس «Text Processing Best Practices» را بررسی می‌کنیم؛ عبارات منظم و ابزارهای پردازش متن برای اعتبارسنجی و تبدیل رشته‌ها به کار می‌روند.",
        ["Text Processing Best Practices: std::regex توابع match، search، replace و iteratorهای regex را فراهم می‌کند.", "Text Processing Best Practices: locale، character traits و پشتیبانی Unicode/UTF-8 جنبه‌های پیشرفتهٔ متن هستند.", "کاربرد عملی: برای متن‌های ساده از عملیات مستقیم رشته و برای الگوهای پیچیده از regex استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::string text = \"clean text\";\n    std::cout << text;\n}\n",
        "clean text",
        "از regexهای بسیار پیچیده یا بازگشتی در ورودی نامعتبر پرهیز کنید.",
        "cpp");

})();
