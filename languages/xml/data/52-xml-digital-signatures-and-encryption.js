(function () {
    const add = xmlGroup("52. XML Digital Signatures and Encryption");

    add(980,
        "XML Digital Signature Overview",
        "XML Digital Signature Overview: XML Digital Signature و XML Encryption اصالت، یکپارچگی و محرمانگی داده و بخش‌های سند را با استانداردهای W3C تأمین می‌کنند.",
        ["XML Digital Signature Overview: XML Signature با SignedInfo، CanonicalizationMethod، SignatureMethod، Reference و DigestValue امضا می‌کند؛ KeyInfo، SignatureValue و Reference بخش‌های اصلی هستند.", "XML Digital Signature Overview: XML Encryption با EncryptedData و EncryptedKey محتوای رمز و کلید رمز را نگه می‌دارد؛ مدیریت کلید و انتخاب الگوریتم‌ها و canonicalization درست حیاتی است.", "این درس بخشی از «52. XML Digital Signatures and Encryption» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<ds:Signature xmlns:ds=\"http://www.w3.org/2000/09/xmldsig#\">\n  <ds:SignedInfo>\n    <ds:CanonicalizationMethod Algorithm=\"http://www.w3.org/2001/10/xml-exc-c14n#\" />\n    <ds:SignatureMethod Algorithm=\"http://www.w3.org/2001/04/xmldsig-more#rsa-sha256\" />\n    <ds:Reference URI=\"#book1\"><ds:DigestMethod Algorithm=\"http://www.w3.org/2001/04/xmlenc#sha256\" /><ds:DigestValue>BASE64DIGEST</ds:DigestValue></ds:Reference>\n  </ds:SignedInfo>\n  <ds:SignatureValue>BASE64SIGNATURE</ds:SignatureValue>\n</ds:Signature>",
        "Signature covers #book1 using RSA-SHA256 and exclusive C14N",
        "همیشه الگوریتم‌های قوی (RSA-SHA256/ECDSA، AES-GCM) را انتخاب کن، canonicalization را صریح تعیین کن و کلیدها را در HSM/KMS نگه دار. (تمرین «XML Digital Signature Overview» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(981,
        "XML Signature Syntax",
        "XML Signature Syntax: XML Digital Signature و XML Encryption اصالت، یکپارچگی و محرمانگی داده و بخش‌های سند را با استانداردهای W3C تأمین می‌کنند.",
        ["XML Signature Syntax: XML Signature با SignedInfo، CanonicalizationMethod، SignatureMethod، Reference و DigestValue امضا می‌کند؛ KeyInfo، SignatureValue و Reference بخش‌های اصلی هستند.", "XML Signature Syntax: XML Encryption با EncryptedData و EncryptedKey محتوای رمز و کلید رمز را نگه می‌دارد؛ مدیریت کلید و انتخاب الگوریتم‌ها و canonicalization درست حیاتی است.", "این درس بخشی از «52. XML Digital Signatures and Encryption» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<ds:Signature xmlns:ds=\"http://www.w3.org/2000/09/xmldsig#\">\n  <ds:SignedInfo>\n    <ds:CanonicalizationMethod Algorithm=\"http://www.w3.org/2001/10/xml-exc-c14n#\" />\n    <ds:SignatureMethod Algorithm=\"http://www.w3.org/2001/04/xmldsig-more#rsa-sha256\" />\n    <ds:Reference URI=\"#book1\"><ds:DigestMethod Algorithm=\"http://www.w3.org/2001/04/xmlenc#sha256\" /><ds:DigestValue>BASE64DIGEST</ds:DigestValue></ds:Reference>\n  </ds:SignedInfo>\n  <ds:SignatureValue>BASE64SIGNATURE</ds:SignatureValue>\n</ds:Signature>",
        "Signature covers #book1 using RSA-SHA256 and exclusive C14N",
        "همیشه الگوریتم‌های قوی (RSA-SHA256/ECDSA، AES-GCM) را انتخاب کن، canonicalization را صریح تعیین کن و کلیدها را در HSM/KMS نگه دار. (تمرین «XML Signature Syntax» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(982,
        "Signature Elements",
        "Signature Elements: XML Digital Signature و XML Encryption اصالت، یکپارچگی و محرمانگی داده و بخش‌های سند را با استانداردهای W3C تأمین می‌کنند.",
        ["Signature Elements: XML Signature با SignedInfo، CanonicalizationMethod، SignatureMethod، Reference و DigestValue امضا می‌کند؛ KeyInfo، SignatureValue و Reference بخش‌های اصلی هستند.", "Signature Elements: XML Encryption با EncryptedData و EncryptedKey محتوای رمز و کلید رمز را نگه می‌دارد؛ مدیریت کلید و انتخاب الگوریتم‌ها و canonicalization درست حیاتی است.", "این درس بخشی از «52. XML Digital Signatures and Encryption» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<ds:Signature xmlns:ds=\"http://www.w3.org/2000/09/xmldsig#\">\n  <ds:SignedInfo>\n    <ds:Reference URI=\"#b1\"><ds:DigestMethod Algorithm=\"http://www.w3.org/2001/04/xmlenc#sha256\" /><ds:DigestValue>abc123=</ds:DigestValue></ds:Reference>\n  </ds:SignedInfo>\n  <ds:SignatureValue>xyz789=</ds:SignatureValue>\n  <ds:KeyInfo><ds:KeyName>signing-key-1</ds:KeyName></ds:KeyInfo>\n</ds:Signature>",
        "Signature includes SignedInfo, SignatureValue, KeyInfo and Reference digest",
        "همیشه الگوریتم‌های قوی (RSA-SHA256/ECDSA، AES-GCM) را انتخاب کن، canonicalization را صریح تعیین کن و کلیدها را در HSM/KMS نگه دار. (تمرین «Signature Elements» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(983,
        "SignedInfo",
        "SignedInfo: XML Digital Signature و XML Encryption اصالت، یکپارچگی و محرمانگی داده و بخش‌های سند را با استانداردهای W3C تأمین می‌کنند.",
        ["SignedInfo: XML Signature با SignedInfo، CanonicalizationMethod، SignatureMethod، Reference و DigestValue امضا می‌کند؛ KeyInfo، SignatureValue و Reference بخش‌های اصلی هستند.", "SignedInfo: XML Encryption با EncryptedData و EncryptedKey محتوای رمز و کلید رمز را نگه می‌دارد؛ مدیریت کلید و انتخاب الگوریتم‌ها و canonicalization درست حیاتی است.", "این درس بخشی از «52. XML Digital Signatures and Encryption» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<ds:Signature xmlns:ds=\"http://www.w3.org/2000/09/xmldsig#\">\n  <ds:SignedInfo>\n    <ds:Reference URI=\"#b1\"><ds:DigestMethod Algorithm=\"http://www.w3.org/2001/04/xmlenc#sha256\" /><ds:DigestValue>abc123=</ds:DigestValue></ds:Reference>\n  </ds:SignedInfo>\n  <ds:SignatureValue>xyz789=</ds:SignatureValue>\n  <ds:KeyInfo><ds:KeyName>signing-key-1</ds:KeyName></ds:KeyInfo>\n</ds:Signature>",
        "Signature includes SignedInfo, SignatureValue, KeyInfo and Reference digest",
        "همیشه الگوریتم‌های قوی (RSA-SHA256/ECDSA، AES-GCM) را انتخاب کن، canonicalization را صریح تعیین کن و کلیدها را در HSM/KMS نگه دار. (تمرین «SignedInfo» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(984,
        "SignatureValue",
        "SignatureValue: XML Digital Signature و XML Encryption اصالت، یکپارچگی و محرمانگی داده و بخش‌های سند را با استانداردهای W3C تأمین می‌کنند.",
        ["SignatureValue: XML Signature با SignedInfo، CanonicalizationMethod، SignatureMethod، Reference و DigestValue امضا می‌کند؛ KeyInfo، SignatureValue و Reference بخش‌های اصلی هستند.", "SignatureValue: XML Encryption با EncryptedData و EncryptedKey محتوای رمز و کلید رمز را نگه می‌دارد؛ مدیریت کلید و انتخاب الگوریتم‌ها و canonicalization درست حیاتی است.", "این درس بخشی از «52. XML Digital Signatures and Encryption» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<ds:Signature xmlns:ds=\"http://www.w3.org/2000/09/xmldsig#\">\n  <ds:SignedInfo>\n    <ds:Reference URI=\"#b1\"><ds:DigestMethod Algorithm=\"http://www.w3.org/2001/04/xmlenc#sha256\" /><ds:DigestValue>abc123=</ds:DigestValue></ds:Reference>\n  </ds:SignedInfo>\n  <ds:SignatureValue>xyz789=</ds:SignatureValue>\n  <ds:KeyInfo><ds:KeyName>signing-key-1</ds:KeyName></ds:KeyInfo>\n</ds:Signature>",
        "Signature includes SignedInfo, SignatureValue, KeyInfo and Reference digest",
        "همیشه الگوریتم‌های قوی (RSA-SHA256/ECDSA، AES-GCM) را انتخاب کن، canonicalization را صریح تعیین کن و کلیدها را در HSM/KMS نگه دار. (تمرین «SignatureValue» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(985,
        "KeyInfo",
        "KeyInfo: XML Digital Signature و XML Encryption اصالت، یکپارچگی و محرمانگی داده و بخش‌های سند را با استانداردهای W3C تأمین می‌کنند.",
        ["KeyInfo: XML Signature با SignedInfo، CanonicalizationMethod، SignatureMethod، Reference و DigestValue امضا می‌کند؛ KeyInfo، SignatureValue و Reference بخش‌های اصلی هستند.", "KeyInfo: XML Encryption با EncryptedData و EncryptedKey محتوای رمز و کلید رمز را نگه می‌دارد؛ مدیریت کلید و انتخاب الگوریتم‌ها و canonicalization درست حیاتی است.", "این درس بخشی از «52. XML Digital Signatures and Encryption» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<ds:Signature xmlns:ds=\"http://www.w3.org/2000/09/xmldsig#\">\n  <ds:SignedInfo>\n    <ds:Reference URI=\"#b1\"><ds:DigestMethod Algorithm=\"http://www.w3.org/2001/04/xmlenc#sha256\" /><ds:DigestValue>abc123=</ds:DigestValue></ds:Reference>\n  </ds:SignedInfo>\n  <ds:SignatureValue>xyz789=</ds:SignatureValue>\n  <ds:KeyInfo><ds:KeyName>signing-key-1</ds:KeyName></ds:KeyInfo>\n</ds:Signature>",
        "Signature includes SignedInfo, SignatureValue, KeyInfo and Reference digest",
        "همیشه الگوریتم‌های قوی (RSA-SHA256/ECDSA، AES-GCM) را انتخاب کن، canonicalization را صریح تعیین کن و کلیدها را در HSM/KMS نگه دار. (تمرین «KeyInfo» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(986,
        "Reference and Digest",
        "Reference and Digest: XML Digital Signature و XML Encryption اصالت، یکپارچگی و محرمانگی داده و بخش‌های سند را با استانداردهای W3C تأمین می‌کنند.",
        ["Reference and Digest: XML Signature با SignedInfo، CanonicalizationMethod، SignatureMethod، Reference و DigestValue امضا می‌کند؛ KeyInfo، SignatureValue و Reference بخش‌های اصلی هستند.", "Reference and Digest: XML Encryption با EncryptedData و EncryptedKey محتوای رمز و کلید رمز را نگه می‌دارد؛ مدیریت کلید و انتخاب الگوریتم‌ها و canonicalization درست حیاتی است.", "این درس بخشی از «52. XML Digital Signatures and Encryption» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<ds:Signature xmlns:ds=\"http://www.w3.org/2000/09/xmldsig#\">\n  <ds:SignedInfo>\n    <ds:Reference URI=\"#b1\"><ds:DigestMethod Algorithm=\"http://www.w3.org/2001/04/xmlenc#sha256\" /><ds:DigestValue>abc123=</ds:DigestValue></ds:Reference>\n  </ds:SignedInfo>\n  <ds:SignatureValue>xyz789=</ds:SignatureValue>\n  <ds:KeyInfo><ds:KeyName>signing-key-1</ds:KeyName></ds:KeyInfo>\n</ds:Signature>",
        "Signature includes SignedInfo, SignatureValue, KeyInfo and Reference digest",
        "همیشه الگوریتم‌های قوی (RSA-SHA256/ECDSA، AES-GCM) را انتخاب کن، canonicalization را صریح تعیین کن و کلیدها را در HSM/KMS نگه دار. (تمرین «Reference and Digest» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(987,
        "Canonicalization Methods",
        "Canonicalization Methods: XML Digital Signature و XML Encryption اصالت، یکپارچگی و محرمانگی داده و بخش‌های سند را با استانداردهای W3C تأمین می‌کنند.",
        ["Canonicalization Methods: XML Signature با SignedInfo، CanonicalizationMethod، SignatureMethod، Reference و DigestValue امضا می‌کند؛ KeyInfo، SignatureValue و Reference بخش‌های اصلی هستند.", "Canonicalization Methods: XML Encryption با EncryptedData و EncryptedKey محتوای رمز و کلید رمز را نگه می‌دارد؛ مدیریت کلید و انتخاب الگوریتم‌ها و canonicalization درست حیاتی است.", "این درس بخشی از «52. XML Digital Signatures and Encryption» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<ds:CanonicalizationMethod xmlns:ds=\"http://www.w3.org/2000/09/xmldsig#\" Algorithm=\"http://www.w3.org/2001/10/xml-exc-c14n#\" />",
        "Exclusive XML Canonicalization is the canonicalization method",
        "همیشه الگوریتم‌های قوی (RSA-SHA256/ECDSA، AES-GCM) را انتخاب کن، canonicalization را صریح تعیین کن و کلیدها را در HSM/KMS نگه دار. (تمرین «Canonicalization Methods» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(988,
        "Signature Algorithms",
        "Signature Algorithms: XML Digital Signature و XML Encryption اصالت، یکپارچگی و محرمانگی داده و بخش‌های سند را با استانداردهای W3C تأمین می‌کنند.",
        ["Signature Algorithms: XML Signature با SignedInfo، CanonicalizationMethod، SignatureMethod، Reference و DigestValue امضا می‌کند؛ KeyInfo، SignatureValue و Reference بخش‌های اصلی هستند.", "Signature Algorithms: XML Encryption با EncryptedData و EncryptedKey محتوای رمز و کلید رمز را نگه می‌دارد؛ مدیریت کلید و انتخاب الگوریتم‌ها و canonicalization درست حیاتی است.", "این درس بخشی از «52. XML Digital Signatures and Encryption» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<ds:SignatureMethod xmlns:ds=\"http://www.w3.org/2000/09/xmldsig#\" Algorithm=\"http://www.w3.org/2001/04/xmldsig-more#rsa-sha256\" />",
        "RSA-SHA256 signature algorithm selected",
        "همیشه الگوریتم‌های قوی (RSA-SHA256/ECDSA، AES-GCM) را انتخاب کن، canonicalization را صریح تعیین کن و کلیدها را در HSM/KMS نگه دار. (تمرین «Signature Algorithms» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(989,
        "XML Signature Verification",
        "XML Signature Verification: XML Digital Signature و XML Encryption اصالت، یکپارچگی و محرمانگی داده و بخش‌های سند را با استانداردهای W3C تأمین می‌کنند.",
        ["XML Signature Verification: XML Signature با SignedInfo، CanonicalizationMethod، SignatureMethod، Reference و DigestValue امضا می‌کند؛ KeyInfo، SignatureValue و Reference بخش‌های اصلی هستند.", "XML Signature Verification: XML Encryption با EncryptedData و EncryptedKey محتوای رمز و کلید رمز را نگه می‌دارد؛ مدیریت کلید و انتخاب الگوریتم‌ها و canonicalization درست حیاتی است.", "این درس بخشی از «52. XML Digital Signatures and Encryption» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmlsec1 --verify --pubkey-cert-pem cert.pem signed.xml",
        "xmlsec1 verifies the XML signature and reports OK",
        "همیشه الگوریتم‌های قوی (RSA-SHA256/ECDSA، AES-GCM) را انتخاب کن، canonicalization را صریح تعیین کن و کلیدها را در HSM/KMS نگه دار. (تمرین «XML Signature Verification» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(990,
        "XML Encryption Overview",
        "XML Encryption Overview: XML Digital Signature و XML Encryption اصالت، یکپارچگی و محرمانگی داده و بخش‌های سند را با استانداردهای W3C تأمین می‌کنند.",
        ["XML Encryption Overview: XML Signature با SignedInfo، CanonicalizationMethod، SignatureMethod، Reference و DigestValue امضا می‌کند؛ KeyInfo، SignatureValue و Reference بخش‌های اصلی هستند.", "XML Encryption Overview: XML Encryption با EncryptedData و EncryptedKey محتوای رمز و کلید رمز را نگه می‌دارد؛ مدیریت کلید و انتخاب الگوریتم‌ها و canonicalization درست حیاتی است.", "این درس بخشی از «52. XML Digital Signatures and Encryption» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xenc:EncryptedData xmlns:xenc=\"http://www.w3.org/2001/04/xmlenc#\" Type=\"http://www.w3.org/2001/04/xmlenc#Element\">\n  <xenc:EncryptionMethod Algorithm=\"http://www.w3.org/2009/xmlenc11#aes256-gcm\" />\n  <xenc:CipherData><xenc:CipherValue>BASE64CIPHERTEXT</xenc:CipherValue></xenc:CipherData>\n</xenc:EncryptedData>",
        "EncryptedData holds AES-256-GCM ciphertext",
        "همیشه الگوریتم‌های قوی (RSA-SHA256/ECDSA، AES-GCM) را انتخاب کن، canonicalization را صریح تعیین کن و کلیدها را در HSM/KMS نگه دار. (تمرین «XML Encryption Overview» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(991,
        "EncryptedData",
        "EncryptedData: XML Digital Signature و XML Encryption اصالت، یکپارچگی و محرمانگی داده و بخش‌های سند را با استانداردهای W3C تأمین می‌کنند.",
        ["EncryptedData: XML Signature با SignedInfo، CanonicalizationMethod، SignatureMethod، Reference و DigestValue امضا می‌کند؛ KeyInfo، SignatureValue و Reference بخش‌های اصلی هستند.", "EncryptedData: XML Encryption با EncryptedData و EncryptedKey محتوای رمز و کلید رمز را نگه می‌دارد؛ مدیریت کلید و انتخاب الگوریتم‌ها و canonicalization درست حیاتی است.", "این درس بخشی از «52. XML Digital Signatures and Encryption» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xenc:EncryptedData xmlns:xenc=\"http://www.w3.org/2001/04/xmlenc#\" Type=\"http://www.w3.org/2001/04/xmlenc#Element\">\n  <xenc:EncryptionMethod Algorithm=\"http://www.w3.org/2009/xmlenc11#aes256-gcm\" />\n  <xenc:CipherData><xenc:CipherValue>BASE64CIPHERTEXT</xenc:CipherValue></xenc:CipherData>\n</xenc:EncryptedData>",
        "EncryptedData holds AES-256-GCM ciphertext",
        "همیشه الگوریتم‌های قوی (RSA-SHA256/ECDSA، AES-GCM) را انتخاب کن، canonicalization را صریح تعیین کن و کلیدها را در HSM/KMS نگه دار. (تمرین «EncryptedData» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(992,
        "EncryptedKey",
        "EncryptedKey: XML Digital Signature و XML Encryption اصالت، یکپارچگی و محرمانگی داده و بخش‌های سند را با استانداردهای W3C تأمین می‌کنند.",
        ["EncryptedKey: XML Signature با SignedInfo، CanonicalizationMethod، SignatureMethod، Reference و DigestValue امضا می‌کند؛ KeyInfo، SignatureValue و Reference بخش‌های اصلی هستند.", "EncryptedKey: XML Encryption با EncryptedData و EncryptedKey محتوای رمز و کلید رمز را نگه می‌دارد؛ مدیریت کلید و انتخاب الگوریتم‌ها و canonicalization درست حیاتی است.", "این درس بخشی از «52. XML Digital Signatures and Encryption» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xenc:EncryptedKey xmlns:xenc=\"http://www.w3.org/2001/04/xmlenc#\">\n  <xenc:EncryptionMethod Algorithm=\"http://www.w3.org/2001/04/xmlenc#rsa-oaep-mgf1p\" />\n  <xenc:CipherData><xenc:CipherValue>BASE64ENCRYPTEDKEY</xenc:CipherValue></xenc:CipherData>\n</xenc:EncryptedKey>",
        "Session key is wrapped with RSA-OAEP; store private keys in an HSM/KMS",
        "همیشه الگوریتم‌های قوی (RSA-SHA256/ECDSA، AES-GCM) را انتخاب کن، canonicalization را صریح تعیین کن و کلیدها را در HSM/KMS نگه دار. (تمرین «EncryptedKey» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(993,
        "Encryption Methods",
        "Encryption Methods: XML Digital Signature و XML Encryption اصالت، یکپارچگی و محرمانگی داده و بخش‌های سند را با استانداردهای W3C تأمین می‌کنند.",
        ["Encryption Methods: XML Signature با SignedInfo، CanonicalizationMethod، SignatureMethod، Reference و DigestValue امضا می‌کند؛ KeyInfo، SignatureValue و Reference بخش‌های اصلی هستند.", "Encryption Methods: XML Encryption با EncryptedData و EncryptedKey محتوای رمز و کلید رمز را نگه می‌دارد؛ مدیریت کلید و انتخاب الگوریتم‌ها و canonicalization درست حیاتی است.", "این درس بخشی از «52. XML Digital Signatures and Encryption» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<EncryptionMethod xmlns=\"http://www.w3.org/2001/04/xmlenc#\" Algorithm=\"http://www.w3.org/2009/xmlenc11#aes256-gcm\" />",
        "AES-256-GCM is recommended for XML encryption",
        "همیشه الگوریتم‌های قوی (RSA-SHA256/ECDSA، AES-GCM) را انتخاب کن، canonicalization را صریح تعیین کن و کلیدها را در HSM/KMS نگه دار. (تمرین «Encryption Methods» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(994,
        "Key Management",
        "Key Management: XML Digital Signature و XML Encryption اصالت، یکپارچگی و محرمانگی داده و بخش‌های سند را با استانداردهای W3C تأمین می‌کنند.",
        ["Key Management: XML Signature با SignedInfo، CanonicalizationMethod، SignatureMethod، Reference و DigestValue امضا می‌کند؛ KeyInfo، SignatureValue و Reference بخش‌های اصلی هستند.", "Key Management: XML Encryption با EncryptedData و EncryptedKey محتوای رمز و کلید رمز را نگه می‌دارد؛ مدیریت کلید و انتخاب الگوریتم‌ها و canonicalization درست حیاتی است.", "این درس بخشی از «52. XML Digital Signatures and Encryption» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xenc:EncryptedKey xmlns:xenc=\"http://www.w3.org/2001/04/xmlenc#\">\n  <xenc:EncryptionMethod Algorithm=\"http://www.w3.org/2001/04/xmlenc#rsa-oaep-mgf1p\" />\n  <xenc:CipherData><xenc:CipherValue>BASE64ENCRYPTEDKEY</xenc:CipherValue></xenc:CipherData>\n</xenc:EncryptedKey>",
        "Session key is wrapped with RSA-OAEP; store private keys in an HSM/KMS",
        "همیشه الگوریتم‌های قوی (RSA-SHA256/ECDSA، AES-GCM) را انتخاب کن، canonicalization را صریح تعیین کن و کلیدها را در HSM/KMS نگه دار. (تمرین «Key Management» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(995,
        "XML Signature and Encryption Best Practices",
        "XML Signature and Encryption Best Practices: XML Digital Signature و XML Encryption اصالت، یکپارچگی و محرمانگی داده و بخش‌های سند را با استانداردهای W3C تأمین می‌کنند.",
        ["XML Signature and Encryption Best Practices: XML Signature با SignedInfo، CanonicalizationMethod، SignatureMethod، Reference و DigestValue امضا می‌کند؛ KeyInfo، SignatureValue و Reference بخش‌های اصلی هستند.", "XML Signature and Encryption Best Practices: XML Encryption با EncryptedData و EncryptedKey محتوای رمز و کلید رمز را نگه می‌دارد؛ مدیریت کلید و انتخاب الگوریتم‌ها و canonicalization درست حیاتی است.", "این درس بخشی از «52. XML Digital Signatures and Encryption» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<best-practices>\n  <item>Use RSA-SHA256 or ECDSA-SHA256</item>\n  <item>Use explicit exclusive C14N</item>\n  <item>Use AES-GCM and RSA-OAEP</item>\n  <item>Verify signature before trusting encrypted content</item>\n</best-practices>",
        "Strong algorithms and explicit canonicalization applied",
        "همیشه الگوریتم‌های قوی (RSA-SHA256/ECDSA، AES-GCM) را انتخاب کن، canonicalization را صریح تعیین کن و کلیدها را در HSM/KMS نگه دار. (تمرین «XML Signature and Encryption Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
