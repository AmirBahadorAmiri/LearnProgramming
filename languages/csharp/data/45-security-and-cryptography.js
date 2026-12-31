(function () {
    const add = csharpGroup("45. Security and Cryptography");

    add(997,
        "Security in .NET",
        "در این درس «Security in .NET» را بررسی می‌کنیم؛ امنیت باید در تمام لایه‌های برنامه از ورودی تا ذخیره‌سازی طراحی شود.",
        ["Security in .NET: اعتبارسنجی ورودی، encoding خروجی، احراز هویت و مجوزدهی پایه‌های امنیت‌اند.", "Security in .NET: هش رمز، HMAC، امضای دیجیتال و رمزنگاری متناظر از ابزارهای .NET هستند.", "کاربرد عملی: از الگوریتم‌ها و APIهای استاندارد و مدیریت امن کلید استفاده کنید."],
        "using System;\n\nstring input = \"<script>alert(1)</script>\";\nstring safe = System.Net.WebUtility.HtmlEncode(input);\nConsole.WriteLine(safe);",
        "&lt;script&gt;alert(1)&lt;/script&gt;",
        "هیچ‌گاه رمز عبور را با هش ساده یا قابل برگشت ذخیره نکنید.",
        "csharp");

    add(998,
        "Secure Coding Principles",
        "در این درس «Secure Coding Principles» را بررسی می‌کنیم؛ امنیت باید در تمام لایه‌های برنامه از ورودی تا ذخیره‌سازی طراحی شود.",
        ["Secure Coding Principles: اعتبارسنجی ورودی، encoding خروجی، احراز هویت و مجوزدهی پایه‌های امنیت‌اند.", "Secure Coding Principles: هش رمز، HMAC، امضای دیجیتال و رمزنگاری متناظر از ابزارهای .NET هستند.", "کاربرد عملی: از الگوریتم‌ها و APIهای استاندارد و مدیریت امن کلید استفاده کنید."],
        "// Focus: Secure Coding Principles\nusing System;\n\nstring input = \"<script>alert(1)</script>\";\nstring safe = System.Net.WebUtility.HtmlEncode(input);\nConsole.WriteLine(safe);",
        "&lt;script&gt;alert(1)&lt;/script&gt;",
        "هیچ‌گاه رمز عبور را با هش ساده یا قابل برگشت ذخیره نکنید.",
        "csharp");

    add(999,
        "Input Validation",
        "در این درس «Input Validation» را بررسی می‌کنیم؛ امنیت باید در تمام لایه‌های برنامه از ورودی تا ذخیره‌سازی طراحی شود.",
        ["Input Validation: اعتبارسنجی ورودی، encoding خروجی، احراز هویت و مجوزدهی پایه‌های امنیت‌اند.", "Input Validation: هش رمز، HMAC، امضای دیجیتال و رمزنگاری متناظر از ابزارهای .NET هستند.", "کاربرد عملی: از الگوریتم‌ها و APIهای استاندارد و مدیریت امن کلید استفاده کنید."],
        "using System;\nusing System.Text.RegularExpressions;\n\nstring input = \"user_123\";\nbool valid = Regex.IsMatch(input, \"^[a-zA-Z0-9_]{3,20}$\");\nConsole.WriteLine(valid);",
        "True",
        "هیچ‌گاه رمز عبور را با هش ساده یا قابل برگشت ذخیره نکنید.",
        "csharp");

    add(1000,
        "Output Encoding",
        "در این درس «Output Encoding» را بررسی می‌کنیم؛ امنیت باید در تمام لایه‌های برنامه از ورودی تا ذخیره‌سازی طراحی شود.",
        ["Output Encoding: اعتبارسنجی ورودی، encoding خروجی، احراز هویت و مجوزدهی پایه‌های امنیت‌اند.", "Output Encoding: هش رمز، HMAC، امضای دیجیتال و رمزنگاری متناظر از ابزارهای .NET هستند.", "کاربرد عملی: از الگوریتم‌ها و APIهای استاندارد و مدیریت امن کلید استفاده کنید."],
        "using System;\n\nstring text = \"<b>Hello</b>\";\nConsole.WriteLine(System.Net.WebUtility.HtmlEncode(text));",
        "&lt;b&gt;Hello&lt;/b&gt;",
        "هیچ‌گاه رمز عبور را با هش ساده یا قابل برگشت ذخیره نکنید.",
        "csharp");

    add(1001,
        "Authentication",
        "در این درس «Authentication» را بررسی می‌کنیم؛ امنیت باید در تمام لایه‌های برنامه از ورودی تا ذخیره‌سازی طراحی شود.",
        ["Authentication: اعتبارسنجی ورودی، encoding خروجی، احراز هویت و مجوزدهی پایه‌های امنیت‌اند.", "Authentication: هش رمز، HMAC، امضای دیجیتال و رمزنگاری متناظر از ابزارهای .NET هستند.", "کاربرد عملی: از الگوریتم‌ها و APIهای استاندارد و مدیریت امن کلید استفاده کنید."],
        "using System;\n\nstring user = \"ali\";\nstring password = \"secret\";\nbool ok = user == \"ali\" && password == \"secret\";\nConsole.WriteLine(ok ? \"authenticated\" : \"denied\");",
        "authenticated",
        "هیچ‌گاه رمز عبور را با هش ساده یا قابل برگشت ذخیره نکنید.",
        "csharp");

    add(1002,
        "Authorization",
        "در این درس «Authorization» را بررسی می‌کنیم؛ امنیت باید در تمام لایه‌های برنامه از ورودی تا ذخیره‌سازی طراحی شود.",
        ["Authorization: اعتبارسنجی ورودی، encoding خروجی، احراز هویت و مجوزدهی پایه‌های امنیت‌اند.", "Authorization: هش رمز، HMAC، امضای دیجیتال و رمزنگاری متناظر از ابزارهای .NET هستند.", "کاربرد عملی: از الگوریتم‌ها و APIهای استاندارد و مدیریت امن کلید استفاده کنید."],
        "using System;\n\nstring role = \"Admin\";\nbool canDelete = role == \"Admin\";\nConsole.WriteLine(canDelete);",
        "True",
        "هیچ‌گاه رمز عبور را با هش ساده یا قابل برگشت ذخیره نکنید.",
        "csharp");

    add(1003,
        "Identity Management",
        "در این درس «Identity Management» را بررسی می‌کنیم؛ امنیت باید در تمام لایه‌های برنامه از ورودی تا ذخیره‌سازی طراحی شود.",
        ["Identity Management: اعتبارسنجی ورودی، encoding خروجی، احراز هویت و مجوزدهی پایه‌های امنیت‌اند.", "Identity Management: هش رمز، HMAC، امضای دیجیتال و رمزنگاری متناظر از ابزارهای .NET هستند.", "کاربرد عملی: از الگوریتم‌ها و APIهای استاندارد و مدیریت امن کلید استفاده کنید."],
        "using System;\n\nvar identity = new { UserId = 42, Name = \"Sara\", Roles = new[] { \"User\", \"Editor\" } };\nConsole.WriteLine($\"{identity.Name}: {string.Join(\",\", identity.Roles)}\");",
        "Sara: User,Editor",
        "هیچ‌گاه رمز عبور را با هش ساده یا قابل برگشت ذخیره نکنید.",
        "csharp");

    add(1004,
        "Password Hashing",
        "در این درس «Password Hashing» را بررسی می‌کنیم؛ امنیت باید در تمام لایه‌های برنامه از ورودی تا ذخیره‌سازی طراحی شود.",
        ["Password Hashing: اعتبارسنجی ورودی، encoding خروجی، احراز هویت و مجوزدهی پایه‌های امنیت‌اند.", "Password Hashing: هش رمز، HMAC، امضای دیجیتال و رمزنگاری متناظر از ابزارهای .NET هستند.", "کاربرد عملی: از الگوریتم‌ها و APIهای استاندارد و مدیریت امن کلید استفاده کنید."],
        "using System;\nusing System.Security.Cryptography;\nusing System.Text;\n\nbyte[] salt = Convert.FromHexString(\"00112233445566778899AABBCCDDEEFF\");\nbyte[] hash = Rfc2898DeriveBytes.Pbkdf2(\"secret\", salt, 100_000, HashAlgorithmName.SHA256, 32);\nbool ok = CryptographicOperations.FixedTimeEquals(hash, Rfc2898DeriveBytes.Pbkdf2(\"secret\", salt, 100_000, HashAlgorithmName.SHA256, 32));\nConsole.WriteLine(ok);",
        "True",
        "هیچ‌گاه رمز عبور را با هش ساده یا قابل برگشت ذخیره نکنید.",
        "csharp");

    add(1005,
        "Secure Password Storage",
        "در این درس «Secure Password Storage» را بررسی می‌کنیم؛ امنیت باید در تمام لایه‌های برنامه از ورودی تا ذخیره‌سازی طراحی شود.",
        ["Secure Password Storage: اعتبارسنجی ورودی، encoding خروجی، احراز هویت و مجوزدهی پایه‌های امنیت‌اند.", "Secure Password Storage: هش رمز، HMAC، امضای دیجیتال و رمزنگاری متناظر از ابزارهای .NET هستند.", "کاربرد عملی: از الگوریتم‌ها و APIهای استاندارد و مدیریت امن کلید استفاده کنید."],
        "// Focus: Secure Password Storage\nusing System;\nusing System.Security.Cryptography;\nusing System.Text;\n\nbyte[] salt = Convert.FromHexString(\"00112233445566778899AABBCCDDEEFF\");\nbyte[] hash = Rfc2898DeriveBytes.Pbkdf2(\"secret\", salt, 100_000, HashAlgorithmName.SHA256, 32);\nbool ok = CryptographicOperations.FixedTimeEquals(hash, Rfc2898DeriveBytes.Pbkdf2(\"secret\", salt, 100_000, HashAlgorithmName.SHA256, 32));\nConsole.WriteLine(ok);",
        "True",
        "هیچ‌گاه رمز عبور را با هش ساده یا قابل برگشت ذخیره نکنید.",
        "csharp");

    add(1006,
        "Cryptography in .NET",
        "در این درس «Cryptography in .NET» را بررسی می‌کنیم؛ امنیت باید در تمام لایه‌های برنامه از ورودی تا ذخیره‌سازی طراحی شود.",
        ["Cryptography in .NET: اعتبارسنجی ورودی، encoding خروجی، احراز هویت و مجوزدهی پایه‌های امنیت‌اند.", "Cryptography in .NET: هش رمز، HMAC، امضای دیجیتال و رمزنگاری متناظر از ابزارهای .NET هستند.", "کاربرد عملی: از الگوریتم‌ها و APIهای استاندارد و مدیریت امن کلید استفاده کنید."],
        "using System;\nusing System.Security.Cryptography;\nusing System.Text;\n\nbyte[] hash = SHA256.HashData(Encoding.UTF8.GetBytes(\"hello\"));\nConsole.WriteLine(hash.Length);",
        "32",
        "هیچ‌گاه رمز عبور را با هش ساده یا قابل برگشت ذخیره نکنید.",
        "csharp");

    add(1007,
        "Hash Algorithms",
        "در این درس «Hash Algorithms» را بررسی می‌کنیم؛ امنیت باید در تمام لایه‌های برنامه از ورودی تا ذخیره‌سازی طراحی شود.",
        ["Hash Algorithms: اعتبارسنجی ورودی، encoding خروجی، احراز هویت و مجوزدهی پایه‌های امنیت‌اند.", "Hash Algorithms: هش رمز، HMAC، امضای دیجیتال و رمزنگاری متناظر از ابزارهای .NET هستند.", "کاربرد عملی: از الگوریتم‌ها و APIهای استاندارد و مدیریت امن کلید استفاده کنید."],
        "using System;\nusing System.Security.Cryptography;\nusing System.Text;\n\nbyte[] data = Encoding.UTF8.GetBytes(\"C#\");\nConsole.WriteLine(Convert.ToHexString(SHA256.HashData(data)).Length);",
        "64",
        "هیچ‌گاه رمز عبور را با هش ساده یا قابل برگشت ذخیره نکنید.",
        "csharp");

    add(1008,
        "HMAC",
        "در این درس «HMAC» را بررسی می‌کنیم؛ امنیت باید در تمام لایه‌های برنامه از ورودی تا ذخیره‌سازی طراحی شود.",
        ["HMAC: اعتبارسنجی ورودی، encoding خروجی، احراز هویت و مجوزدهی پایه‌های امنیت‌اند.", "HMAC: هش رمز، HMAC، امضای دیجیتال و رمزنگاری متناظر از ابزارهای .NET هستند.", "کاربرد عملی: از الگوریتم‌ها و APIهای استاندارد و مدیریت امن کلید استفاده کنید."],
        "using System;\nusing System.Security.Cryptography;\nusing System.Text;\n\nbyte[] key = Encoding.UTF8.GetBytes(\"secret-key\");\nbyte[] data = Encoding.UTF8.GetBytes(\"message\");\nbyte[] mac = HMACSHA256.HashData(key, data);\nConsole.WriteLine(mac.Length);",
        "32",
        "هیچ‌گاه رمز عبور را با هش ساده یا قابل برگشت ذخیره نکنید.",
        "csharp");

    add(1009,
        "Digital Signatures",
        "در این درس «Digital Signatures» را بررسی می‌کنیم؛ امنیت باید در تمام لایه‌های برنامه از ورودی تا ذخیره‌سازی طراحی شود.",
        ["Digital Signatures: اعتبارسنجی ورودی، encoding خروجی، احراز هویت و مجوزدهی پایه‌های امنیت‌اند.", "Digital Signatures: هش رمز، HMAC، امضای دیجیتال و رمزنگاری متناظر از ابزارهای .NET هستند.", "کاربرد عملی: از الگوریتم‌ها و APIهای استاندارد و مدیریت امن کلید استفاده کنید."],
        "using System;\nusing System.Security.Cryptography;\nusing System.Text;\n\nusing var rsa = RSA.Create(2048);\nbyte[] data = Encoding.UTF8.GetBytes(\"important document\");\nbyte[] signature = rsa.SignData(data, HashAlgorithmName.SHA256, RSASignaturePadding.Pkcs1);\nbool valid = rsa.VerifyData(data, signature, HashAlgorithmName.SHA256, RSASignaturePadding.Pkcs1);\nConsole.WriteLine(valid);",
        "True",
        "هیچ‌گاه رمز عبور را با هش ساده یا قابل برگشت ذخیره نکنید.",
        "csharp");

    add(1010,
        "Symmetric Encryption",
        "در این درس «Symmetric Encryption» را بررسی می‌کنیم؛ امنیت باید در تمام لایه‌های برنامه از ورودی تا ذخیره‌سازی طراحی شود.",
        ["Symmetric Encryption: اعتبارسنجی ورودی، encoding خروجی، احراز هویت و مجوزدهی پایه‌های امنیت‌اند.", "Symmetric Encryption: هش رمز، HMAC، امضای دیجیتال و رمزنگاری متناظر از ابزارهای .NET هستند.", "کاربرد عملی: از الگوریتم‌ها و APIهای استاندارد و مدیریت امن کلید استفاده کنید."],
        "using System;\nusing System.Security.Cryptography;\nusing System.Text;\n\nusing var aes = Aes.Create();\naes.GenerateKey();\naes.GenerateIV();\nbyte[] plain = Encoding.UTF8.GetBytes(\"secret message\");\nusing var encryptor = aes.CreateEncryptor();\nbyte[] cipher = encryptor.TransformFinalBlock(plain, 0, plain.Length);\nConsole.WriteLine(cipher.Length > 0);",
        "True",
        "هیچ‌گاه رمز عبور را با هش ساده یا قابل برگشت ذخیره نکنید.",
        "csharp");

    add(1011,
        "Asymmetric Encryption",
        "در این درس «Asymmetric Encryption» را بررسی می‌کنیم؛ امنیت باید در تمام لایه‌های برنامه از ورودی تا ذخیره‌سازی طراحی شود.",
        ["Asymmetric Encryption: اعتبارسنجی ورودی، encoding خروجی، احراز هویت و مجوزدهی پایه‌های امنیت‌اند.", "Asymmetric Encryption: هش رمز، HMAC، امضای دیجیتال و رمزنگاری متناظر از ابزارهای .NET هستند.", "کاربرد عملی: از الگوریتم‌ها و APIهای استاندارد و مدیریت امن کلید استفاده کنید."],
        "using System;\nusing System.Security.Cryptography;\nusing System.Text;\n\nusing var rsa = RSA.Create(2048);\nbyte[] data = Encoding.UTF8.GetBytes(\"hello RSA\");\nbyte[] encrypted = rsa.Encrypt(data, RSAEncryptionPadding.OaepSHA256);\nbyte[] decrypted = rsa.Decrypt(encrypted, RSAEncryptionPadding.OaepSHA256);\nConsole.WriteLine(Encoding.UTF8.GetString(decrypted));",
        "hello RSA",
        "هیچ‌گاه رمز عبور را با هش ساده یا قابل برگشت ذخیره نکنید.",
        "csharp");

    add(1012,
        "Key Management",
        "در این درس «Key Management» را بررسی می‌کنیم؛ امنیت باید در تمام لایه‌های برنامه از ورودی تا ذخیره‌سازی طراحی شود.",
        ["Key Management: اعتبارسنجی ورودی، encoding خروجی، احراز هویت و مجوزدهی پایه‌های امنیت‌اند.", "Key Management: هش رمز، HMAC، امضای دیجیتال و رمزنگاری متناظر از ابزارهای .NET هستند.", "کاربرد عملی: از الگوریتم‌ها و APIهای استاندارد و مدیریت امن کلید استفاده کنید."],
        "using System;\n\n// Store keys in a secure vault or protected configuration, never in source control.\nConsole.WriteLine(\"Keep encryption keys separate from application code.\");",
        "Keep encryption keys separate from application code.",
        "هیچ‌گاه رمز عبور را با هش ساده یا قابل برگشت ذخیره نکنید.",
        "csharp");

    add(1013,
        "Secure Random Number Generation",
        "در این درس «Secure Random Number Generation» را بررسی می‌کنیم؛ امنیت باید در تمام لایه‌های برنامه از ورودی تا ذخیره‌سازی طراحی شود.",
        ["Secure Random Number Generation: اعتبارسنجی ورودی، encoding خروجی، احراز هویت و مجوزدهی پایه‌های امنیت‌اند.", "Secure Random Number Generation: هش رمز، HMAC، امضای دیجیتال و رمزنگاری متناظر از ابزارهای .NET هستند.", "کاربرد عملی: از الگوریتم‌ها و APIهای استاندارد و مدیریت امن کلید استفاده کنید."],
        "using System;\nusing System.Security.Cryptography;\n\nint value = RandomNumberGenerator.GetInt32(1, 100);\nConsole.WriteLine(value is >= 1 and < 100);",
        "True",
        "هیچ‌گاه رمز عبور را با هش ساده یا قابل برگشت ذخیره نکنید.",
        "csharp");

    add(1014,
        "TLS and HTTPS",
        "در این درس «TLS and HTTPS» را بررسی می‌کنیم؛ امنیت باید در تمام لایه‌های برنامه از ورودی تا ذخیره‌سازی طراحی شود.",
        ["TLS and HTTPS: اعتبارسنجی ورودی، encoding خروجی، احراز هویت و مجوزدهی پایه‌های امنیت‌اند.", "TLS and HTTPS: هش رمز، HMAC، امضای دیجیتال و رمزنگاری متناظر از ابزارهای .NET هستند.", "کاربرد عملی: از الگوریتم‌ها و APIهای استاندارد و مدیریت امن کلید استفاده کنید."],
        "using System;\nusing System.Net.Http;\n\nusing var client = new HttpClient();\nConsole.WriteLine(client.BaseAddress?.Scheme ?? \"Configure HTTPS endpoints.\");",
        "Configure HTTPS endpoints.",
        "هیچ‌گاه رمز عبور را با هش ساده یا قابل برگشت ذخیره نکنید.",
        "csharp");

    add(1015,
        "Certificate Validation",
        "در این درس «Certificate Validation» را بررسی می‌کنیم؛ امنیت باید در تمام لایه‌های برنامه از ورودی تا ذخیره‌سازی طراحی شود.",
        ["Certificate Validation: اعتبارسنجی ورودی، encoding خروجی، احراز هویت و مجوزدهی پایه‌های امنیت‌اند.", "Certificate Validation: هش رمز، HMAC، امضای دیجیتال و رمزنگاری متناظر از ابزارهای .NET هستند.", "کاربرد عملی: از الگوریتم‌ها و APIهای استاندارد و مدیریت امن کلید استفاده کنید."],
        "using System;\nusing System.Security.Cryptography.X509Certificates;\n\nusing var chain = new X509Chain();\nConsole.WriteLine(chain.ChainPolicy.RevocationMode);",
        "Online",
        "هیچ‌گاه رمز عبور را با هش ساده یا قابل برگشت ذخیره نکنید.",
        "csharp");

    add(1016,
        "Secure Configuration",
        "در این درس «Secure Configuration» را بررسی می‌کنیم؛ امنیت باید در تمام لایه‌های برنامه از ورودی تا ذخیره‌سازی طراحی شود.",
        ["Secure Configuration: اعتبارسنجی ورودی، encoding خروجی، احراز هویت و مجوزدهی پایه‌های امنیت‌اند.", "Secure Configuration: هش رمز، HMAC، امضای دیجیتال و رمزنگاری متناظر از ابزارهای .NET هستند.", "کاربرد عملی: از الگوریتم‌ها و APIهای استاندارد و مدیریت امن کلید استفاده کنید."],
        "using System;\n\nstring? key = Environment.GetEnvironmentVariable(\"APP_SECRET\");\nConsole.WriteLine(key is null ? \"Secret is not hard-coded in source.\" : \"Secret loaded from environment.\");",
        "Secret is not hard-coded in source.",
        "هیچ‌گاه رمز عبور را با هش ساده یا قابل برگشت ذخیره نکنید.",
        "csharp");

    add(1017,
        "SQL Injection Prevention",
        "در این درس «SQL Injection Prevention» را بررسی می‌کنیم؛ امنیت باید در تمام لایه‌های برنامه از ورودی تا ذخیره‌سازی طراحی شود.",
        ["SQL Injection Prevention: اعتبارسنجی ورودی، encoding خروجی، احراز هویت و مجوزدهی پایه‌های امنیت‌اند.", "SQL Injection Prevention: هش رمز، HMAC، امضای دیجیتال و رمزنگاری متناظر از ابزارهای .NET هستند.", "کاربرد عملی: از الگوریتم‌ها و APIهای استاندارد و مدیریت امن کلید استفاده کنید."],
        "using System;\n\nstring userId = \"1 OR 1=1\";\nstring sql = \"SELECT * FROM Users WHERE Id = @id\";\nConsole.WriteLine($\"{sql} (parameter: {userId})\");",
        "SELECT * FROM Users WHERE Id = @id (parameter: 1 OR 1=1)",
        "هیچ‌گاه رمز عبور را با هش ساده یا قابل برگشت ذخیره نکنید.",
        "csharp");

    add(1018,
        "Cross-Site Scripting Prevention",
        "در این درس «Cross-Site Scripting Prevention» را بررسی می‌کنیم؛ امنیت باید در تمام لایه‌های برنامه از ورودی تا ذخیره‌سازی طراحی شود.",
        ["Cross-Site Scripting Prevention: اعتبارسنجی ورودی، encoding خروجی، احراز هویت و مجوزدهی پایه‌های امنیت‌اند.", "Cross-Site Scripting Prevention: هش رمز، HMAC، امضای دیجیتال و رمزنگاری متناظر از ابزارهای .NET هستند.", "کاربرد عملی: از الگوریتم‌ها و APIهای استاندارد و مدیریت امن کلید استفاده کنید."],
        "using System;\n\nstring userInput = \"<img src=x onerror=alert(1)>\";\nConsole.WriteLine(System.Net.WebUtility.HtmlEncode(userInput));",
        "&lt;img src=x onerror=alert(1)&gt;",
        "هیچ‌گاه رمز عبور را با هش ساده یا قابل برگشت ذخیره نکنید.",
        "csharp");

    add(1019,
        "Secrets and Credential Handling",
        "در این درس «Secrets and Credential Handling» را بررسی می‌کنیم؛ امنیت باید در تمام لایه‌های برنامه از ورودی تا ذخیره‌سازی طراحی شود.",
        ["Secrets and Credential Handling: اعتبارسنجی ورودی، encoding خروجی، احراز هویت و مجوزدهی پایه‌های امنیت‌اند.", "Secrets and Credential Handling: هش رمز، HMAC، امضای دیجیتال و رمزنگاری متناظر از ابزارهای .NET هستند.", "کاربرد عملی: از الگوریتم‌ها و APIهای استاندارد و مدیریت امن کلید استفاده کنید."],
        "using System;\n\n// Never commit passwords or API keys. Use Secret Manager in development and a vault in production.\nConsole.WriteLine(\"Secrets should be injected at runtime.\");",
        "Secrets should be injected at runtime.",
        "هیچ‌گاه رمز عبور را با هش ساده یا قابل برگشت ذخیره نکنید.",
        "csharp");

    add(1020,
        "Security Best Practices",
        "در این درس «Security Best Practices» را بررسی می‌کنیم؛ امنیت باید در تمام لایه‌های برنامه از ورودی تا ذخیره‌سازی طراحی شود.",
        ["Security Best Practices: اعتبارسنجی ورودی، encoding خروجی، احراز هویت و مجوزدهی پایه‌های امنیت‌اند.", "Security Best Practices: هش رمز، HMAC، امضای دیجیتال و رمزنگاری متناظر از ابزارهای .NET هستند.", "کاربرد عملی: از الگوریتم‌ها و APIهای استاندارد و مدیریت امن کلید استفاده کنید."],
        "// Focus: Security Best Practices\nusing System;\n\nstring input = \"<script>alert(1)</script>\";\nstring safe = System.Net.WebUtility.HtmlEncode(input);\nConsole.WriteLine(safe);",
        "&lt;script&gt;alert(1)&lt;/script&gt;",
        "هیچ‌گاه رمز عبور را با هش ساده یا قابل برگشت ذخیره نکنید.",
        "csharp");

})();
