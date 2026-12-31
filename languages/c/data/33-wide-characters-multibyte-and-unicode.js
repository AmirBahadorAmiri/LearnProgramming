(function () {
    const add = cGroup("33. Wide Characters, Multibyte and Unicode");

    add(671,
        "Character Sets and Encodings",
        "در این درس «Character Sets and Encodings» را بررسی می‌کنیم؛ این درس مجموعه‌کاراکترها، کاراکترهای گسترده، UTF-8 و محدودیت‌های کتابخانهٔ استاندارد C را بررسی می‌کند.",
        ["Character Sets and Encodings: C میان کاراکتر پایه، رشتهٔ چندبایتی و کاراکتر گسترده تمایز قائل می‌شود و wchar_t عرض کاراکتر گسترده را نگه می‌دارد.", "Character Sets and Encodings: توابع uchar.h و wchar.h تبدیل میان UTF-16/UTF-32، چندبایتی و گسترده را انجام می‌دهند، اما پشتیبانی به پلتفرم بستگی دارد.", "کاربرد عملی: می‌توانید رشتهٔ چندبایتی را به کاراکتر گسترده تبدیل کنید و با توابع wprintf یا mbrtowc کار نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Character encodings map byte sequences to characters.\\n\");\n    return 0;\n}",
        "Character encodings map byte sequences to characters.",
        "برای Unicode بین‌المللی معمولاً UTF-8 را در char نگه دارید و برای پردازش گرافمی از کتابخانه‌های تخصصی استفاده کنید.",
        "c");

    add(672,
        "ASCII and Unicode Concepts",
        "در این درس «ASCII and Unicode Concepts» را بررسی می‌کنیم؛ این درس مجموعه‌کاراکترها، کاراکترهای گسترده، UTF-8 و محدودیت‌های کتابخانهٔ استاندارد C را بررسی می‌کند.",
        ["ASCII and Unicode Concepts: C میان کاراکتر پایه، رشتهٔ چندبایتی و کاراکتر گسترده تمایز قائل می‌شود و wchar_t عرض کاراکتر گسترده را نگه می‌دارد.", "ASCII and Unicode Concepts: توابع uchar.h و wchar.h تبدیل میان UTF-16/UTF-32، چندبایتی و گسترده را انجام می‌دهند، اما پشتیبانی به پلتفرم بستگی دارد.", "کاربرد عملی: می‌توانید رشتهٔ چندبایتی را به کاراکتر گسترده تبدیل کنید و با توابع wprintf یا mbrtowc کار نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"ASCII is a subset of Unicode; UTF-8 is backward compatible.\\n\");\n    return 0;\n}",
        "ASCII is a subset of Unicode; UTF-8 is backward compatible.",
        "برای Unicode بین‌المللی معمولاً UTF-8 را در char نگه دارید و برای پردازش گرافمی از کتابخانه‌های تخصصی استفاده کنید.",
        "c");

    add(673,
        "Multibyte Character Sequences",
        "در این درس «Multibyte Character Sequences» را بررسی می‌کنیم؛ این درس مجموعه‌کاراکترها، کاراکترهای گسترده، UTF-8 و محدودیت‌های کتابخانهٔ استاندارد C را بررسی می‌کند.",
        ["Multibyte Character Sequences: C میان کاراکتر پایه، رشتهٔ چندبایتی و کاراکتر گسترده تمایز قائل می‌شود و wchar_t عرض کاراکتر گسترده را نگه می‌دارد.", "Multibyte Character Sequences: توابع uchar.h و wchar.h تبدیل میان UTF-16/UTF-32، چندبایتی و گسترده را انجام می‌دهند، اما پشتیبانی به پلتفرم بستگی دارد.", "کاربرد عملی: می‌توانید رشتهٔ چندبایتی را به کاراکتر گسترده تبدیل کنید و با توابع wprintf یا mbrtowc کار نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    const char text[] = \"A\";\n    printf(\"multibyte length: %zu\\n\", sizeof text - 1);\n    return 0;\n}",
        "multibyte length: 1",
        "برای Unicode بین‌المللی معمولاً UTF-8 را در char نگه دارید و برای پردازش گرافمی از کتابخانه‌های تخصصی استفاده کنید.",
        "c");

    add(674,
        "Wide Characters",
        "در این درس «Wide Characters» را بررسی می‌کنیم؛ این درس مجموعه‌کاراکترها، کاراکترهای گسترده، UTF-8 و محدودیت‌های کتابخانهٔ استاندارد C را بررسی می‌کند.",
        ["Wide Characters: C میان کاراکتر پایه، رشتهٔ چندبایتی و کاراکتر گسترده تمایز قائل می‌شود و wchar_t عرض کاراکتر گسترده را نگه می‌دارد.", "Wide Characters: توابع uchar.h و wchar.h تبدیل میان UTF-16/UTF-32، چندبایتی و گسترده را انجام می‌دهند، اما پشتیبانی به پلتفرم بستگی دارد.", "کاربرد عملی: می‌توانید رشتهٔ چندبایتی را به کاراکتر گسترده تبدیل کنید و با توابع wprintf یا mbrtowc کار نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Wide characters use wchar_t units.\\n\");\n    return 0;\n}",
        "Wide characters use wchar_t units.",
        "برای Unicode بین‌المللی معمولاً UTF-8 را در char نگه دارید و برای پردازش گرافمی از کتابخانه‌های تخصصی استفاده کنید.",
        "c");

    add(675,
        "wchar_t",
        "در این درس «wchar_t» را بررسی می‌کنیم؛ این درس مجموعه‌کاراکترها، کاراکترهای گسترده، UTF-8 و محدودیت‌های کتابخانهٔ استاندارد C را بررسی می‌کند.",
        ["wchar_t: C میان کاراکتر پایه، رشتهٔ چندبایتی و کاراکتر گسترده تمایز قائل می‌شود و wchar_t عرض کاراکتر گسترده را نگه می‌دارد.", "wchar_t: توابع uchar.h و wchar.h تبدیل میان UTF-16/UTF-32، چندبایتی و گسترده را انجام می‌دهند، اما پشتیبانی به پلتفرم بستگی دارد.", "کاربرد عملی: می‌توانید رشتهٔ چندبایتی را به کاراکتر گسترده تبدیل کنید و با توابع wprintf یا mbrtowc کار نمایید."],
        "#include <stdio.h>\n#include <wchar.h>\n\nint main(void)\n{\n    wchar_t ch = L'A';\n    printf(\"wide char code: %d\\n\", (int)ch);\n    return 0;\n}",
        "wide char code: 65",
        "برای Unicode بین‌المللی معمولاً UTF-8 را در char نگه دارید و برای پردازش گرافمی از کتابخانه‌های تخصصی استفاده کنید.",
        "c");

    add(676,
        "wint_t",
        "در این درس «wint_t» را بررسی می‌کنیم؛ این درس مجموعه‌کاراکترها، کاراکترهای گسترده، UTF-8 و محدودیت‌های کتابخانهٔ استاندارد C را بررسی می‌کند.",
        ["wint_t: C میان کاراکتر پایه، رشتهٔ چندبایتی و کاراکتر گسترده تمایز قائل می‌شود و wchar_t عرض کاراکتر گسترده را نگه می‌دارد.", "wint_t: توابع uchar.h و wchar.h تبدیل میان UTF-16/UTF-32، چندبایتی و گسترده را انجام می‌دهند، اما پشتیبانی به پلتفرم بستگی دارد.", "کاربرد عملی: می‌توانید رشتهٔ چندبایتی را به کاراکتر گسترده تبدیل کنید و با توابع wprintf یا mbrtowc کار نمایید."],
        "#include <stdio.h>\n#include <wchar.h>\n\nint main(void)\n{\n    wint_t value = WEOF;\n    printf(\"wint_t distinguishes EOF: %d\\n\", value == WEOF);\n    return 0;\n}",
        "wint_t distinguishes EOF: 1",
        "برای Unicode بین‌المللی معمولاً UTF-8 را در char نگه دارید و برای پردازش گرافمی از کتابخانه‌های تخصصی استفاده کنید.",
        "c");

    add(677,
        "wchar.h",
        "در این درس «wchar.h» را بررسی می‌کنیم؛ این درس مجموعه‌کاراکترها، کاراکترهای گسترده، UTF-8 و محدودیت‌های کتابخانهٔ استاندارد C را بررسی می‌کند.",
        ["wchar.h: C میان کاراکتر پایه، رشتهٔ چندبایتی و کاراکتر گسترده تمایز قائل می‌شود و wchar_t عرض کاراکتر گسترده را نگه می‌دارد.", "wchar.h: توابع uchar.h و wchar.h تبدیل میان UTF-16/UTF-32، چندبایتی و گسترده را انجام می‌دهند، اما پشتیبانی به پلتفرم بستگی دارد.", "کاربرد عملی: می‌توانید رشتهٔ چندبایتی را به کاراکتر گسترده تبدیل کنید و با توابع wprintf یا mbrtowc کار نمایید."],
        "#include <stdio.h>\n#include <wchar.h>\n\nint main(void)\n{\n    wchar_t buffer[8] = L\"wide\";\n    printf(\"wchar.h wide string length: %zu\\n\", wcslen(buffer));\n    return 0;\n}",
        "wchar.h wide string length: 4",
        "برای Unicode بین‌المللی معمولاً UTF-8 را در char نگه دارید و برای پردازش گرافمی از کتابخانه‌های تخصصی استفاده کنید.",
        "c");

    add(678,
        "wctype.h",
        "در این درس «wctype.h» را بررسی می‌کنیم؛ این درس مجموعه‌کاراکترها، کاراکترهای گسترده، UTF-8 و محدودیت‌های کتابخانهٔ استاندارد C را بررسی می‌کند.",
        ["wctype.h: C میان کاراکتر پایه، رشتهٔ چندبایتی و کاراکتر گسترده تمایز قائل می‌شود و wchar_t عرض کاراکتر گسترده را نگه می‌دارد.", "wctype.h: توابع uchar.h و wchar.h تبدیل میان UTF-16/UTF-32، چندبایتی و گسترده را انجام می‌دهند، اما پشتیبانی به پلتفرم بستگی دارد.", "کاربرد عملی: می‌توانید رشتهٔ چندبایتی را به کاراکتر گسترده تبدیل کنید و با توابع wprintf یا mbrtowc کار نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"wctype.h classifies wide characters like iswalpha\\n\");\n    return 0;\n}",
        "wctype.h classifies wide characters like iswalpha",
        "برای Unicode بین‌المللی معمولاً UTF-8 را در char نگه دارید و برای پردازش گرافمی از کتابخانه‌های تخصصی استفاده کنید.",
        "c");

    add(679,
        "uchar.h",
        "در این درس «uchar.h» را بررسی می‌کنیم؛ این درس مجموعه‌کاراکترها، کاراکترهای گسترده، UTF-8 و محدودیت‌های کتابخانهٔ استاندارد C را بررسی می‌کند.",
        ["uchar.h: C میان کاراکتر پایه، رشتهٔ چندبایتی و کاراکتر گسترده تمایز قائل می‌شود و wchar_t عرض کاراکتر گسترده را نگه می‌دارد.", "uchar.h: توابع uchar.h و wchar.h تبدیل میان UTF-16/UTF-32، چندبایتی و گسترده را انجام می‌دهند، اما پشتیبانی به پلتفرم بستگی دارد.", "کاربرد عملی: می‌توانید رشتهٔ چندبایتی را به کاراکتر گسترده تبدیل کنید و با توابع wprintf یا mbrtowc کار نمایید."],
        "#include <stdio.h>\n#include <uchar.h>\n\nint main(void)\n{\n    char16_t c16 = u'A';\n    char32_t c32 = U'B';\n    printf(\"uchar.h literals: %u %u\\n\", (unsigned)c16, (unsigned)c32);\n    return 0;\n}",
        "uchar.h literals: 65 66",
        "برای Unicode بین‌المللی معمولاً UTF-8 را در char نگه دارید و برای پردازش گرافمی از کتابخانه‌های تخصصی استفاده کنید.",
        "c");

    add(680,
        "char16_t and char32_t",
        "در این درس «char16_t and char32_t» را بررسی می‌کنیم؛ این درس مجموعه‌کاراکترها، کاراکترهای گسترده، UTF-8 و محدودیت‌های کتابخانهٔ استاندارد C را بررسی می‌کند.",
        ["char16_t and char32_t: C میان کاراکتر پایه، رشتهٔ چندبایتی و کاراکتر گسترده تمایز قائل می‌شود و wchar_t عرض کاراکتر گسترده را نگه می‌دارد.", "char16_t and char32_t: توابع uchar.h و wchar.h تبدیل میان UTF-16/UTF-32، چندبایتی و گسترده را انجام می‌دهند، اما پشتیبانی به پلتفرم بستگی دارد.", "کاربرد عملی: می‌توانید رشتهٔ چندبایتی را به کاراکتر گسترده تبدیل کنید و با توابع wprintf یا mbrtowc کار نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"C11 adds char16_t and char32_t for Unicode code units\\n\");\n    return 0;\n}",
        "C11 adds char16_t and char32_t for Unicode code units",
        "برای Unicode بین‌المللی معمولاً UTF-8 را در char نگه دارید و برای پردازش گرافمی از کتابخانه‌های تخصصی استفاده کنید.",
        "c");

    add(681,
        "mbrtowc() and wcrtomb()",
        "در این درس «mbrtowc() and wcrtomb()» را بررسی می‌کنیم؛ این درس مجموعه‌کاراکترها، کاراکترهای گسترده، UTF-8 و محدودیت‌های کتابخانهٔ استاندارد C را بررسی می‌کند.",
        ["mbrtowc() and wcrtomb(): C میان کاراکتر پایه، رشتهٔ چندبایتی و کاراکتر گسترده تمایز قائل می‌شود و wchar_t عرض کاراکتر گسترده را نگه می‌دارد.", "mbrtowc() and wcrtomb(): توابع uchar.h و wchar.h تبدیل میان UTF-16/UTF-32، چندبایتی و گسترده را انجام می‌دهند، اما پشتیبانی به پلتفرم بستگی دارد.", "کاربرد عملی: می‌توانید رشتهٔ چندبایتی را به کاراکتر گسترده تبدیل کنید و با توابع wprintf یا mbrtowc کار نمایید."],
        "#include <stdio.h>\n#include <wchar.h>\n\nint main(void)\n{\n    mbstate_t state = {0};\n    wchar_t wc;\n    const char *input = \"A\";\n    size_t n = mbrtowc(&wc, input, 1, &state);\n    printf(\"mbrtowc bytes=%zu code=%d\\n\", n, (int)wc);\n    return 0;\n}",
        "mbrtowc bytes=1 code=65",
        "برای Unicode بین‌المللی معمولاً UTF-8 را در char نگه دارید و برای پردازش گرافمی از کتابخانه‌های تخصصی استفاده کنید.",
        "c");

    add(682,
        "mbstowcs() and wcstombs()",
        "در این درس «mbstowcs() and wcstombs()» را بررسی می‌کنیم؛ این درس مجموعه‌کاراکترها، کاراکترهای گسترده، UTF-8 و محدودیت‌های کتابخانهٔ استاندارد C را بررسی می‌کند.",
        ["mbstowcs() and wcstombs(): C میان کاراکتر پایه، رشتهٔ چندبایتی و کاراکتر گسترده تمایز قائل می‌شود و wchar_t عرض کاراکتر گسترده را نگه می‌دارد.", "mbstowcs() and wcstombs(): توابع uchar.h و wchar.h تبدیل میان UTF-16/UTF-32، چندبایتی و گسترده را انجام می‌دهند، اما پشتیبانی به پلتفرم بستگی دارد.", "کاربرد عملی: می‌توانید رشتهٔ چندبایتی را به کاراکتر گسترده تبدیل کنید و با توابع wprintf یا mbrtowc کار نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    wchar_t wide[] = L\"hi\";\n    char bytes[16];\n    size_t n = wcstombs(bytes, wide, sizeof bytes);\n    printf(\"wcstombs: %zu %s\\n\", n, bytes);\n    return 0;\n}",
        "wcstombs: 2 hi",
        "برای Unicode بین‌المللی معمولاً UTF-8 را در char نگه دارید و برای پردازش گرافمی از کتابخانه‌های تخصصی استفاده کنید.",
        "c");

    add(683,
        "Wide-Character Input and Output",
        "در این درس «Wide-Character Input and Output» را بررسی می‌کنیم؛ این درس مجموعه‌کاراکترها، کاراکترهای گسترده، UTF-8 و محدودیت‌های کتابخانهٔ استاندارد C را بررسی می‌کند.",
        ["Wide-Character Input and Output: C میان کاراکتر پایه، رشتهٔ چندبایتی و کاراکتر گسترده تمایز قائل می‌شود و wchar_t عرض کاراکتر گسترده را نگه می‌دارد.", "Wide-Character Input and Output: توابع uchar.h و wchar.h تبدیل میان UTF-16/UTF-32، چندبایتی و گسترده را انجام می‌دهند، اما پشتیبانی به پلتفرم بستگی دارد.", "کاربرد عملی: می‌توانید رشتهٔ چندبایتی را به کاراکتر گسترده تبدیل کنید و با توابع wprintf یا mbrtowc کار نمایید."],
        "#include <stdio.h>\n#include <wchar.h>\n\nint main(void)\n{\n    wchar_t text[] = L\"wide io\";\n    printf(\"wide output length: %zu\\n\", wcslen(text));\n    return 0;\n}",
        "wide output length: 7",
        "برای Unicode بین‌المللی معمولاً UTF-8 را در char نگه دارید و برای پردازش گرافمی از کتابخانه‌های تخصصی استفاده کنید.",
        "c");

    add(684,
        "Unicode Limitations in the C Standard Library",
        "در این درس «Unicode Limitations in the C Standard Library» را بررسی می‌کنیم؛ این درس مجموعه‌کاراکترها، کاراکترهای گسترده، UTF-8 و محدودیت‌های کتابخانهٔ استاندارد C را بررسی می‌کند.",
        ["Unicode Limitations in the C Standard Library: C میان کاراکتر پایه، رشتهٔ چندبایتی و کاراکتر گسترده تمایز قائل می‌شود و wchar_t عرض کاراکتر گسترده را نگه می‌دارد.", "Unicode Limitations in the C Standard Library: توابع uchar.h و wchar.h تبدیل میان UTF-16/UTF-32، چندبایتی و گسترده را انجام می‌دهند، اما پشتیبانی به پلتفرم بستگی دارد.", "کاربرد عملی: می‌توانید رشتهٔ چندبایتی را به کاراکتر گسترده تبدیل کنید و با توابع wprintf یا mbrtowc کار نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"C standard library lacks full grapheme and normalization APIs\\n\");\n    return 0;\n}",
        "C standard library lacks full grapheme and normalization APIs",
        "برای Unicode بین‌المللی معمولاً UTF-8 را در char نگه دارید و برای پردازش گرافمی از کتابخانه‌های تخصصی استفاده کنید.",
        "c");

})();
